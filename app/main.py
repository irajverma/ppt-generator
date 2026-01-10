from flask import Flask, request, send_file
from flask_cors import CORS
from app.generator import PPTGenerator
import tempfile

app = Flask(__name__)
CORS(app)

@app.route('/generate', methods=['POST'])
def generate():
    try:
        data = request.json
        generator = PPTGenerator()
        
        with tempfile.NamedTemporaryFile(suffix='.pptx', delete=False) as tmp:
            output_path = generator.generate_presentation(
                data['topic'],
                int(data.get('slides', 5)),
                tmp.name
            )
            return send_file(output_path, as_attachment=True, download_name=f"{data['topic']}.pptx")
    
    except Exception as e:
        return {"error": str(e)}, 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)