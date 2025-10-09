# Stock Analysis Application

A comprehensive stock market analysis platform built with Next.js, React, and Finnhub API, providing real-time stock data, market insights, and financial analysis tools.

## 🚀 Features

- **Real-time Stock Data**: Get up-to-date stock prices, market trends, and historical data
- **Interactive Charts**: Visualize stock performance with interactive candlestick charts
- **Watchlist**: Track your favorite stocks in a personalized watchlist
- **F&O Analysis**: Specialized tools for Futures and Options market analysis
- **Market Overview**: Comprehensive view of market indices and top movers
- **User Authentication**: Secure signup and login functionality
- **Responsive Design**: Optimized for both desktop and mobile devices

## 🛠️ Tech Stack

- **Frontend**: Next.js 13+ with App Router
- **Styling**: Tailwind CSS with custom theming
- **UI Components**: Radix UI Primitives
- **Data Visualization**: Recharts
- **API Integration**: Finnhub API for market data
- **State Management**: React Context API
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide Icons
- **Deployment**: Vercel (optimized with @vercel/analytics)

## 📂 Project Structure

```
.
├── app/                    # App router pages
│   ├── api/                # API routes
│   │   └── finnhub/        # Finnhub API endpoints
│   ├── dashboard/          # User dashboard
│   ├── markets/            # Market overview
│   ├── fno/                # F&O analysis
│   ├── stock/[symbol]/     # Individual stock pages
│   ├── watchlist/          # User watchlist
│   └── ...
├── components/             # Reusable UI components
├── hooks/                  # Custom React hooks
├── public/                 # Static assets
└── styles/                 # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0.0 or later
- npm or pnpm
- Finnhub API key (get it from [finnhub.io](https://finnhub.io/))

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/stock-analysis-app.git
   cd stock-analysis-app
   ```

2. Install dependencies
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

3. Create a `.env.local` file in the root directory and add your API key:
   ```env
   NEXT_PUBLIC_FINNHUB_API_KEY=your_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   # or
   pnpm dev
   # or
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📊 API Endpoints

The application uses the following Finnhub API endpoints:

- `GET /api/finnhub/quote?symbol=`: Get real-time stock quote
- `GET /api/finnhub/candle?symbol=&resolution=&from=&to=`: Get historical candle data
- `GET /api/finnhub/search?q=`: Search for stocks and symbols

## 🧪 Testing

Run the test suite:
```bash
npm test
# or
pnpm test
```

## 🏗️ Building for Production

```bash
npm run build
# or
pnpm build
```


## 🤝 Contributing

We welcome contributions from the community! Here's how you can help improve this project:

### 🛠️ How to Contribute

1. **Fork the Repository**
   - Click the 'Fork' button at the top right of the repository page
   - Clone your forked repository locally:
     ```bash
     git clone https://github.com/your-username/stock-analysis-app.git
     cd stock-analysis-app
     ```

2. **Set Up Development Environment**
   - Install dependencies:
     ```bash
     npm install
     # or
     pnpm install
     ```
   - Create a `.env.local` file with your API keys (see [Getting Started](#-getting-started))

3. **Create a New Branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b bugfix/description-of-fix
   ```

4. **Make Your Changes**
   - Follow the existing code style and patterns
   - Write clear, concise commit messages
   - Add tests if applicable

5. **Test Your Changes**
   ```bash
   npm test
   # or
   pnpm test
   ```

6. **Commit and Push**
   ```bash
   git add .
   git commit -m "feat: add new feature"  # or "fix: fix bug", "docs: update documentation", etc.
   git push origin your-branch-name
   ```

7. **Create a Pull Request**
   - Go to the original repository
   - Click 'New Pull Request'
   - Select your branch
   - Fill in the PR template with details about your changes
   - Submit the PR and wait for review

### 📋 Contribution Guidelines

- Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification for commit messages
- Keep PRs focused on a single feature or bug fix
- Update documentation when adding new features
- Ensure all tests pass before submitting a PR
- Be respectful and constructive in all communications

### 🐛 Reporting Issues

Found a bug or have a feature request? Please [open an issue](https://github.com/your-username/stock-analysis-app/issues) and include:
- A clear description of the issue
- Steps to reproduce (if applicable)
- Expected vs actual behavior
- Screenshots (if helpful)
- Browser/OS version (if relevant)

## 📧 Contact

For any queries, please open an issue on the GitHub repository.
