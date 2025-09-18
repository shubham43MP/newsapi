# 📰 React News Feed

## Introduction
#### This is a simple single-page news aggregator UI that fetches and displays news from multiple sources.

## 📌 Prerequisites
#### Ensure you have the following installed before running the project:

- [Docker](https://www.docker.com/)
- API keys for:
  - [The Guardian](https://open-platform.theguardian.com/)
  - [The New York Times](https://developer.nytimes.com/)
  - [News API](https://newsapi.org/)

## 🚀 Getting Started

### 1️⃣ Clone the Repository  
```sh
git clone git@github.com:TechInnovator687/news-feed.git
cd news-feed
```

### 2️⃣ Set Up Environment Variables

Create a .env file in the root directory, following the structure in .env.example. This should include your API keys.

### 3️⃣ Install and Run the Application
Use Docker to install dependencies, build the application, and serve it on port 3000:

```
docker-compose up --build
```
## 🎯 Features
#### ✔ Fetches news from The Guardian, New York Times, and News API  
#### ✔ Filtering and Personalization available for The Guardian & NY Times  
#### ✔ .env.example provided for easy setup  

## ⚡ Assumptions & Limitations
#### Filtering and personalization are only available for The Guardian and New York Times, due to News API limitations.
#### Currently, category selection allows only one category at a time. Enhancing this to support multiple selections would require parallel Promise.all requests for each category.

## 📌 Possible Improvements
### These limitation are a result of balancing work with this test task within the 5 days time limit.
#### ✅ Multi-category selection for a richer feed experience.  
#### ✅ Better UI/UX enhancements to improve usability.  
#### ✅ Caching strategies to optimize API requests.
#### ✅ Ideally I would have also added dynamic routes for each category making requests to each category API for each source.