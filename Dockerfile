# Stage 1: Builder
FROM python:3.9-slim as builder

WORKDIR /app
# Copy from project root to /app in container
COPY requirements.txt .

RUN pip install --user -r requirements.txt

# Stage 2: Runtime
FROM python:3.9-slim
WORKDIR /app

# Copy installed packages
COPY --from=builder /root/.local /root/.local
# Copy the entire app folder
COPY ./app ./app

ENV PATH=/root/.local/bin:$PATH
ENV PYTHONPATH=/app
EXPOSE 5000
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "--workers", "4", "app.main:app"]