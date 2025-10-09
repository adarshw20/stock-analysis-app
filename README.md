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

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For any queries, please open an issue on the GitHub repository.
