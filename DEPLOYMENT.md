# Deployment Guide

This guide explains how to deploy your **ppt-generator** application using **GitHub**.
We will deploy the **Frontend** to [Vercel](https://vercel.com) and the **Backend** to [Render](https://render.com).

## Prerequisites

1.  A [GitHub Account](https://github.com).
2.  A [Vercel Account](https://vercel.com/signup).
3.  A [Render Account](https://render.com/register).
4.  Your code pushed to a GitHub repository.

---

## Part 1: Backend Deployment (Render)

Render is excellent for Dockerized Python applications.

1.  **Create a New Web Service**:
    *   Go to your [Render Dashboard](https://dashboard.render.com).
    *   Click **New +** -> **Web Service**.
    *   Connect your GitHub account if you haven't already.
    *   Select your `ppt-generator` repository.

2.  **Configure the Service**:
    *   **Name**: `ppt-generator-backend` (or similar).
    *   **Region**: Choose one close to you.
    *   **Branch**: `main`.
    *   **Runtime**: **Docker**. (Render will automatically detect the `Dockerfile` in your project root).

3.  **Environment Variables**:
    *   Scroll down to the "Environment Variables" section.
    *   Add any secrets you use (e.g., `OPENAI_API_KEY` if your app uses one).
    *   *Note*: If you don't have secrets yet, you can skip this.

4.  **Deploy**:
    *   Click **Create Web Service**.
    *   Render will start building your Docker image. This might take a few minutes.
    *   Once finished, you will get a URL like `https://ppt-generator-backend.onrender.com`. **Copy this URL**.

---

## Part 2: Frontend Deployment (Vercel)

Vercel is the creators of Next.js and provides the best hosting for it.

1.  **Import Project**:
    *   Go to your [Vercel Dashboard](https://vercel.com/dashboard).
    *   Click **Add New...** -> **Project**.
    *   Import your `ppt-generator` repository.

2.  **Configure Project**:
    *   **Framework Preset**: It should auto-detect **Next.js**.
    *   **Root Directory**: Click "Edit" and select the **`frontend`** folder. **This is crucial** because your Next.js app lives inside the `frontend` folder, not the root.

3.  **Environment Variables**:
    *   Expand the **Environment Variables** section.
    *   Add a variable for your backend URL so the frontend can talk to it.
    *   **Name**: `NEXT_PUBLIC_BACKEND_URL` (or whatever variable name you used in your frontend code).
    *   **Value**: Paste the Render URL you copied earlier (e.g., `https://ppt-generator-backend.onrender.com`).
    *   *Tip*: Make sure not to include a trailing slash `/` if your code doesn't expect it.

4.  **Deploy**:
    *   Click **Deploy**.
    *   Vercel will build your site.
    *   Once complete, you will get a live URL for your frontend.

---

## Automatic Updates

Since you connected both services to your GitHub repository:
*   **Pushing to `main`** will automatically trigger a new deployment on **both** Vercel and Render.
*   You don't need to manually deploy again!
