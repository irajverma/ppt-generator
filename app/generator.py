# -*- coding: utf-8 -*-
import os
import json
import tempfile
import requests
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor
import google.generativeai as genai
from PIL import Image
from io import BytesIO
from dotenv import load_dotenv
import time
from typing import List, Dict, Optional

# Load environment variables
load_dotenv()

class PPTGenerator:
    def __init__(self, api_key: str = None):
        """Initialize with rate limiting and proper error handling"""
        self.api_key = api_key or os.getenv('GEMINI_API_KEY')
        if not self.api_key:
            raise ValueError("Gemini API key required. Set GEMINI_API_KEY in .env or pass as argument.")

        # Configure API clients
        genai.configure(api_key=self.api_key)
        self.model = genai.GenerativeModel('gemini-pro')
        self.model_vision = genai.GenerativeModel('gemini-pro-vision')
        
        # Rate limiting
        self.last_api_call = 0
        self.min_call_interval = 1.5  # seconds

    def _rate_limit(self):
        """Enforce minimum time between API calls"""
        elapsed = time.time() - self.last_api_call
        if elapsed < self.min_call_interval:
            time.sleep(self.min_call_interval - elapsed)
        self.last_api_call = time.time()

    def generate_content_outline(self, topic: str, num_slides: int = 5) -> List[Dict]:
        """Generate structured presentation outline with fallback"""
        self._rate_limit()
        
        prompt = f"""Create a {num_slides}-slide PowerPoint outline about "{topic}" as JSON.
        Structure each slide with:
        - title (string)
        - content (list of bullet points)
        - slide_type (title/content/image/conclusion)
        
        Example:
        {{
            "title": "Introduction", 
            "content": ["Overview", "Key objectives"],
            "slide_type": "title"
        }}"""
        
        try:
            response = self.model.generate_content(prompt)
            content = self._parse_response(response.text)
            return content[:num_slides]  # Ensure correct slide count
        except Exception as e:
            print(f"Outline generation failed: {str(e)}")
            return self._get_fallback_outline(topic, num_slides)

    def _parse_response(self, text: str) -> List[Dict]:
        """Extract JSON from API response with validation"""
        try:
            # Handle markdown code blocks
            if "```json" in text:
                text = text.split("```json")[1].split("```")[0].strip()
            elif "```" in text:
                text = text.split("```")[1].strip()
            
            data = json.loads(text)
            
            # Validate structure
            if not isinstance(data, list):
                raise ValueError("Expected list of slides")
                
            for slide in data:
                if not all(k in slide for k in ['title', 'content', 'slide_type']):
                    raise ValueError("Missing required slide fields")
                    
            return data
            
        except (json.JSONDecodeError, ValueError) as e:
            print(f"Response parsing failed: {str(e)}")
            raise

    def _get_fallback_outline(self, topic: str, num_slides: int) -> List[Dict]:
        """Default outline if API fails"""
        return [
            {
                "title": f"Introduction to {topic}",
                "content": ["Overview", "Key objectives"],
                "slide_type": "title"
            },
            *[
                {
                    "title": f"Key Point {i+1}",
                    "content": [f"Detail {j+1}" for j in range(3)],
                    "slide_type": "content"
                } for i in range(num_slides-2)
            ],
            {
                "title": "Conclusion",
                "content": ["Summary", "Next steps"],
                "slide_type": "conclusion"
            }
        ]

    def generate_image_query(self, content: str) -> str:
        """Generate search query for slide images"""
        self._rate_limit()
        
        prompt = f"""Create a 5-word max image search query for this content:
        {content}
        Return ONLY the search terms."""
        
        try:
            response = self.model.generate_content(prompt)
            return response.text.strip() or "professional presentation"
        except Exception as e:
            print(f"Image query generation failed: {str(e)}")
            return "professional presentation"

    def download_image(self, query: str, save_path: str = None) -> Optional[str]:
        """Download image from Pexels with error handling"""
        if not os.getenv('PEXELS_API_KEY'):
            print("PEXELS_API_KEY not set - using placeholder")
            return None
            
        try:
            headers = {'Authorization': os.getenv('PEXELS_API_KEY')}
            params = {
                'query': query,
                'per_page': 1,
                'orientation': 'landscape'
            }
            
            response = requests.get(
                "https://api.pexels.com/v1/search",
                headers=headers,
                params=params,
                timeout=10
            )
            response.raise_for_status()
            
            data = response.json()
            if not data.get('photos'):
                raise ValueError("No images found")
                
            image_url = data['photos'][0]['src']['large2x']
            img_response = requests.get(image_url, timeout=10)
            img_response.raise_for_status()
            
            save_path = save_path or f"temp_{query[:10]}.jpg"
            with open(save_path, 'wb') as f:
                f.write(img_response.content)
                
            return save_path
            
        except Exception as e:
            print(f"Image download failed: {str(e)}")
            return None

    def generate_presentation(self, topic, num_slides=5, output_path=None):
        """Renamed from create_presentation"""
        print(f"Generating presentation on: {topic}")
        prs = Presentation()
        outline = self.generate_content_outline(topic, num_slides)
        
        for i, slide_data in enumerate(outline):
            self._add_slide(prs, slide_data, i)
        
        prs.save(output_path)
        return output_path

    def _add_slide(self, presentation: Presentation, data: Dict, index: int):
        """Add slide based on type"""
        slide_type = data.get('slide_type', 'content')
        
        if slide_type == 'title' or index == 0:
            self._add_title_slide(presentation, data)
        elif slide_type == 'image':
            self._add_image_slide(presentation, data)
        else:
            self._add_content_slide(presentation, data)

    def _add_title_slide(self, presentation: Presentation, data: Dict):
        """Title slide with centered formatting"""
        slide = presentation.slides.add_slide(presentation.slide_layouts[0])
        title = slide.shapes.title
        title.text = data['title']
        
        # Formatting
        title.text_frame.paragraphs[0].font.size = Pt(44)
        title.text_frame.paragraphs[0].font.bold = True
        title.text_frame.paragraphs[0].alignment = PP_ALIGN.CENTER
        title.text_frame.paragraphs[0].font.color.rgb = RGBColor(0x2A, 0x5C, 0xAA)  # Dark blue

    def _add_content_slide(self, presentation: Presentation, data: Dict):
        """Bullet point slide with optional image"""
        slide = presentation.slides.add_slide(presentation.slide_layouts[1])
        
        # Title
        title = slide.shapes.title
        title.text = data['title']
        title.text_frame.paragraphs[0].font.size = Pt(36)
        
        # Content
        content = slide.placeholders[1].text_frame
        for point in data['content']:
            p = content.add_paragraph()
            p.text = point
            p.level = 0
            p.font.size = Pt(18)
            p.space_after = Pt(12)

        # Add image every 3rd content slide
        if len(presentation.slides) % 3 == 0:
            self._add_slide_image(slide, ' '.join(data['content'][:3]))

    def _add_image_slide(self, presentation: Presentation, data: Dict):
        """Image-focused slide with caption"""
        slide = presentation.slides.add_slide(presentation.slide_layouts[5])  # Blank
        
        # Title
        title_box = slide.shapes.add_textbox(Inches(0.5), Inches(0.5), Inches(9), Inches(1))
        title = title_box.text_frame
        title.text = data['title']
        title.paragraphs[0].font.size = Pt(28)
        title.paragraphs[0].font.bold = True
        
        # Download and add image
        img_path = self.download_image(self.generate_image_query(data['content']))
        if img_path:
            slide.shapes.add_picture(
                img_path, 
                Inches(1), 
                Inches(1.5), 
                height=Inches(4.5)
            )
            os.remove(img_path)

    def generate(self, topic: str, num_slides: int = 5) -> str:
        """Complete generation pipeline"""
        print(f"Starting presentation on: {topic}")
        
        outline = self.generate_content_outline(topic, num_slides)
        output_path = self.create_presentation(outline)
        
        print(f"Presentation saved to: {output_path}")
        return output_path


if __name__ == "__main__":
    # Example usage
    try:
        generator = PPTGenerator()
        generator.generate(
            topic="Artificial Intelligence in Healthcare",
            num_slides=6
        )
    except Exception as e:
        print(f"Error: {str(e)}")
        print("Please set GEMINI_API_KEY and PEXELS_API_KEY in .env file")