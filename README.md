# AI React Number Adder

A small ASP.NET Core and React application for generating, selecting, and locking random numbers. The interface uses Bootstrap and Vite.

## Features

- Generate unique random integers from 1 to 1,000.
- Add numbers to or remove them from the selected list.
- Lock selected numbers to prevent removal until they are unlocked.
- View available and selected numbers on the same page.

Numbers are kept in React state for the current session. Refreshing the page clears them. No database is required.

## Prerequisites

- .NET 9 SDK
- Node.js 20.19+ or 22.12+ and npm

## Run locally

From the repository root, install the frontend dependencies and start the web project.

```powershell
cd AIReactNumberAdder.Web/ClientApp
npm ci
cd ..
dotnet run
```

The development startup launches Vite automatically. Open [http://localhost:3000](http://localhost:3000) for the interface.

The checked-in ASP.NET Core launch profile and Vite proxy currently use [http://localhost:5084](http://localhost:5084) for the backend. If your local launch profile uses a different port, check that it matches the proxy target in `ClientApp/vite.config.js`.

## Project structure

```text
AIReactNumberAdder.sln
AIReactNumberAdder.Web/
  Program.cs                  ASP.NET Core startup
  Properties/launchSettings.json
  ClientApp/
    src/
      App.jsx                 Shared page layout
      App.css                 Interface styles
      components/             Number and selected-number tables
      hooks/useNumbers.js     Number generation and selection state
    vite.config.js            Vite server and proxy configuration
```

## Build

From `AIReactNumberAdder.Web/ClientApp`, run `npm run build` to build the frontend. From `AIReactNumberAdder.Web`, run `dotnet build` to build the web project.
