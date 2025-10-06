# Chat Application

A modern, responsive messaging application built with Next.js, TypeScript, and Tailwind CSS. This project implements a feature-rich chat interface with support for text formatting, file attachments, emoji reactions, and scheduled messaging.

## ✨ Features

### Core Functionality
- **Real-time Messaging**: Send and receive messages instantly
- **Message Bubbles**: Clean, modern message display with user avatars
- **Responsive Design**: Optimized for both desktop and mobile devices
- **TypeScript**: Full type safety throughout the application

### Advanced Features
- **Markdown Support**: Rich text formatting with bold, italic, code blocks, and links
- **File & Image Attachments**: Upload and preview files before sending
- **Emoji Reactions**: React to messages with quick emoji buttons
- **Scheduled Messages**: Schedule messages to be sent at specific times
- **Clipboard Paste**: Paste images directly from clipboard
- **Keyboard Shortcuts**: Convenient formatting shortcuts (Ctrl+B, Ctrl+I, etc.)

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0 or later
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd chat-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## 🏗️ Architecture

### Project Structure
```
src/
├── app/                 # Next.js app directory
│   ├── layout.tsx       # Root layout with providers
│   ├── page.tsx         # Main chat page
│   └── globals.css      # Global styles and mobile optimizations
├── components/          # React components
│   ├── ChatInterface.tsx     # Main chat container
│   ├── MessageList.tsx       # Message display area
│   ├── MessageBubble.tsx     # Individual message component
│   ├── MessageInput.tsx      # Message composition area
│   ├── MessageAttachments.tsx # File attachment display
│   ├── MessageReactions.tsx  # Emoji reactions
│   ├── MessageTimestamp.tsx  # Time display component
│   ├── MarkdownRenderer.tsx  # Rich text rendering
│   ├── UserAvatar.tsx        # User profile pictures
│   ├── EmojiPicker.tsx       # Emoji selection
├── context/             # React Context providers
│   └── ChatContext.tsx  # Global state management
└── types/               # TypeScript definitions
    └── index.ts         # Type definitions
```

### State Management
The application uses React Context for state management, providing:
- Message storage and management
- User information and status
- Real-time updates and notifications
- File attachment handling

## 🎨 Key Features Demonstrated

### UI Components
- **Modern Message Bubbles**: Rounded corners with proper spacing matching the design reference
- **User Avatars**: Profile pictures with online status indicators  
- **Formatting Toolbar**: Easy access to text formatting options
- **File Previews**: Visual previews for images and file information
- **Emoji Reactions**: Hover-to-reveal quick reaction buttons
- **Responsive Layout**: Adapts seamlessly to different screen sizes

### Technical Implementation
- **Next.js 15**: React framework with App Router
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first CSS framework for styling
- **React Context**: Efficient state management solution
- **React Markdown**: Rich text rendering with syntax highlighting

## 🔧 Usage Instructions

### Sending Messages
1. Type your message in the input field at the bottom
2. Use formatting buttons for **bold**, *italic*, `code`, and [links](url)
3. Attach files by clicking the paperclip icon
4. Add emojis using the smiley face button
5. Press Enter or click Send to send your message

### Formatting Features
- **Bold**: Ctrl+B or click Bold button
- **Italic**: Ctrl+I or click Italic button  
- **Code**: Click Code button or use backticks
- **Links**: Ctrl+K or click Link button
- **Emoji**: Click emoji button to open picker

### Advanced Features
- **Reactions**: Hover over messages to see quick reaction buttons
- **Scheduling**: Click calendar icon to schedule messages
- **File Upload**: Drag and drop files or click attach button
- **Clipboard Paste**: Paste images directly from clipboard
