# Maki Graphic Recording MCP

A Model Context Protocol (MCP) server that generates comprehensive Japanese graphic recording-style infographic prompts and creates HTML files with Font Awesome icons and beautiful visual design. This tool helps create engaging, visual content following Japanese graphic recording principles.

## Features

- **Graphic Recording Prompt Generation**: Creates detailed Japanese prompts for converting content into graphic recording-style infographics
- **HTML File Creation**: Generates beautiful HTML files with Font Awesome icons, animations, and responsive design
- **Japanese Design Principles**: Follows authentic Japanese graphic recording methodologies
- **Font Awesome Integration**: Extensive use of Font Awesome icons for visual storytelling
- **Responsive Design**: Mobile-friendly HTML output with modern CSS

## Requirements

- Node.js 18 or newer
- Any MCP client (Cursor, VS Code, Claude Desktop, Claude Code, Windsurf, LM Studio, Goose, etc.)

## Installation

### NPX Usage (Recommended)

Add the server to your MCP client configuration:

```json
{
  "mcpServers": {
    "maki-graphic-recording-mcp": {
      "command": "npx",
      "args": ["maki-graphic-recording-mcp@latest"]
    }
  }
}
```

### Local Development

```bash
git clone <repository-url>
cd maki-graphic-recording-mcp
npm install
npm run build
```

## Client Setup Examples

### Cursor

Create or edit `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "maki-graphic-recording-mcp": {
      "command": "npx",
      "args": ["maki-graphic-recording-mcp@latest"]
    }
  }
}
```

### VS Code (with MCP extension)

Add to your MCP configuration:

```json
{
  "mcpServers": {
    "maki-graphic-recording-mcp": {
      "command": "npx",
      "args": ["maki-graphic-recording-mcp@latest"]
    }
  }
}
```

### Claude Desktop

Edit `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or equivalent:

```json
{
  "mcpServers": {
    "maki-graphic-recording-mcp": {
      "command": "npx",
      "args": ["maki-graphic-recording-mcp@latest"]
    }
  }
}
```

### Windsurf

Add to your Windsurf MCP configuration:

```json
{
  "mcpServers": {
    "maki-graphic-recording-mcp": {
      "command": "npx",
      "args": ["maki-graphic-recording-mcp@latest"]
    }
  }
}
```

## Tools

### 1. generate_graphic_recording_prompt

Generates a comprehensive Japanese graphic recording-style infographic prompt with detailed design specifications.

**Parameters:**
- `topic` (required): The main topic or subject for the infographic
- `target_audience` (optional): The intended audience for the infographic
- `key_points` (optional): Array of key points to highlight
- `output_filename` (optional): Filename for saving the prompt

**Example Usage:**

```json
{
  "tool": "generate_graphic_recording_prompt",
  "arguments": {
    "topic": "人工知能の未来",
    "target_audience": "技術者と研究者",
    "key_points": ["機械学習の進歩", "倫理的課題", "社会への影響", "将来の可能性"]
  }
}
```

### 2. create_html_infographic

Creates an HTML file with graphic recording-style design based on provided content.

**Parameters:**
- `content` (required): The HTML content to include in the infographic
- `filename` (optional): Filename for the HTML file
- `title` (optional): Title for the HTML page

**Example Usage:**

```json
{
  "tool": "create_html_infographic",
  "arguments": {
    "content": "<h2><i class='fas fa-brain fa-2x'></i> 人工知能の革新</h2><p>AIの発展により、私たちの未来が変わります。</p>",
    "filename": "ai-future-infographic.html",
    "title": "AI Future - Graphic Recording"
  }
}
```

## Design Specifications

The generated prompts include detailed specifications for:

- **Color Scheme**: Mystic Library palette with 5 carefully selected colors
- **Typography**: Japanese handwriting-style fonts (Yomogi, Zen Kurenaido, Kaisei Decol)
- **Font Awesome Integration**: Extensive icon usage with size variations and animations
- **Layout**: 3-column responsive design with card components
- **Animations**: CSS animations and Font Awesome effects
- **Accessibility**: Proper contrast and readable design

## Font Awesome Icon Categories

The tool provides guidance for appropriate icon usage:

- **Time/Sequence**: fa-clock, fa-hourglass, fa-calendar
- **Location**: fa-location-dot, fa-map, fa-compass
- **People/Organizations**: fa-user, fa-users, fa-building
- **Actions**: fa-person-running, fa-gears, fa-hammer
- **Ideas**: fa-brain, fa-lightbulb, fa-comments
- **Emotions**: fa-face-smile, fa-heart, fa-temperature-half
- **Growth**: fa-seedling, fa-arrow-trend-up, fa-chart-line
- **Problems**: fa-triangle-exclamation, fa-bug, fa-ban
- **Solutions**: fa-check, fa-trophy, fa-handshake

## Development

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Test locally
node build/index.js
```

## Publishing to NPM

1. Update version in `package.json`
2. Build the project: `npm run build`
3. Publish: `npm publish --access public`

## VS Code Install Links

- [VS Code Stable](https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%7B%22name%22%3A%22maki-graphic-recording-mcp%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22maki-graphic-recording-mcp%40latest%22%5D%7D)
- [VS Code Insiders](https://insiders.vscode.dev/redirect?url=vscode-insiders%3Amcp%2Finstall%3F%7B%22name%22%3A%22maki-graphic-recording-mcp%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22maki-graphic-recording-mcp%40latest%22%5D%7D)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## Notes

- Pin version with `@1.0.0` for stability
- Provider-agnostic design for maximum compatibility
- Optimized for Japanese graphic recording methodology
- Extensive Font Awesome icon integration for visual appeal
