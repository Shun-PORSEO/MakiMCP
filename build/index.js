#!/usr/bin/env node
import "dotenv/config";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ErrorCode, McpError, } from "@modelcontextprotocol/sdk/types.js";
import * as fs from "fs";
import * as path from "path";
function buildGraphicRecordingPrompt(args) {
    const { topic, target_audience = "一般的な読者", key_points = ["主要ポイント1", "主要ポイント2", "主要ポイント3"], } = args;
    const keyPointsText = key_points.map(point => `- ${point}`).join('\n');
    return `グラフィックレコーディング風インフォグラフィック変換プロンプト V2

目的
以下の内容を、超一流デザイナーが作成したような、日本語で完璧なグラフィックレコーディング風のHTMLインフォグラフィックに変換してください。情報設計とビジュアルデザインの両面で最高水準を目指します。
手書き風の図形やFont Awesomeアイコンを大きく活用して内容を視覚的かつ直感的に表現します。

デザイン仕様
カラースキーム
<palette>
<color name='MysticLibrary-1' rgb='2E578C' r='46' g='87' b='140' />
<color name='MysticLibrary-2' rgb='182D40' r='24' g='45' b='64' />
<color name='MysticLibrary-3' rgb='BF807A' r='191' g='128' b='122' />
<color name='MysticLibrary-4' rgb='592A2A' r='89' g='42' b='42' />
<color name='MysticLibrary-5' rgb='F2F2F2' r='242' g='242' b='242' />
</palette>

グラフィックレコーディング要素
左上から右へ、上から下へと情報を順次配置
日本語の手書き風フォントの使用（Yomogi, Zen Kurenaido, Kaisei Decol）
手描き風の囲み線、矢印、バナー、吹き出し
テキストと視覚要素（Font Awesomeアイコン、シンプルな図形）の組み合わせ
Font Awesomeアイコンは各セクションの内容を表現するものを大きく（2x〜3x）表示
キーワードごとに関連するFont Awesomeアイコンを隣接配置
キーワードの強調（色付き下線、マーカー効果、Font Awesomeによる装飾）
関連する概念を線や矢印で接続し、接続部にもFont Awesomeアイコン（fa-arrow-right, fa-connection等）を挿入
Font Awesomeアニメーション効果（fa-beat, fa-bounce, fa-fade, fa-flip, fa-shake, fa-spin）を適切に活用
重要なポイントには「fa-circle-exclamation」や「fa-lightbulb」などのアイコンを目立つ大きさで配置
数値やデータには「fa-chart-line」や「fa-percent」などの関連アイコンを添える
感情や状態を表すには表情アイコン（fa-face-smile, fa-face-frown等）を活用
アイコンにホバー効果（色変化、サイズ変化）を付与
背景にはFont Awesomeの薄いパターンを配置（fa-shapes等を透過度を下げて配置）

アニメーション効果
Font Awesomeアイコンに連動するアニメーション（fa-beat, fa-bounce, fa-fade等）
重要キーワード出現時のハイライト効果（グラデーション変化）
接続線や矢印の流れるようなアニメーション
アイコンの回転・拡大縮小アニメーション（特に注目させたい箇所）
背景グラデーションの緩やかな変化
スクロールに連動した要素の出現効果
クリック/タップでアイコンが反応する効果

タイポグラフィ
タイトル：32px、グラデーション効果、太字、Font Awesomeアイコンを左右に配置
サブタイトル：16px、#475569、関連するFont Awesomeアイコンを添える
セクション見出し：18px、#1e40af、左側にFont Awesomeアイコンを必ず配置し、アイコンにはアニメーション効果
本文：14px、#334155、行間1.4、重要キーワードには関連するFont Awesomeアイコンを小さく添える
フォント指定：
<style>
@import url('https://fonts.googleapis.com/css2?family=Kaisei+Decol&family=Yomogi&family=Zen+Kurenaido&display=swap');
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css');
</style>

レイアウト
ヘッダー：左揃えタイトル（大きなFont Awesomeアイコンを添える）＋右揃え日付/出典
3カラム構成：左側33%、中央33%、右側33%
カード型コンポーネント：白背景、角丸12px、微細シャドウ、右上にFont Awesomeアイコンを配置
セクション間の適切な余白と階層構造（階層を示すFont Awesomeアイコンを活用）
適切にグラスモーフィズムを活用（背後にぼかしたFont Awesomeアイコンを配置）
横幅は100%
重要な要素は中央寄り、補足情報は周辺部に配置

グラフィックレコーディング表現技法
テキストと視覚要素のバランスを重視（文字情報の50%以上をFont Awesomeアイコンで視覚的に補完）
キーワードを囲み線や色で強調し、関連するFont Awesomeアイコンを必ず添える
概念ごとに最適なFont Awesomeアイコンを選定（抽象的な概念には複数の関連アイコンを組み合わせて表現）
数値データは簡潔なグラフや図表で表現し、データ種類に応じたFont Awesomeアイコン（fa-chart-pie, fa-chart-column等）を配置
接続線や矢印で情報間の関係性を明示し、関係性の種類に応じたアイコン（fa-link, fa-code-branch等）を添える
余白を効果的に活用して視認性を確保（余白にも薄いFont Awesomeパターンを配置可）
コントラストと色の使い分けでメリハリを付け、カラースキームに沿ったアイコン色を活用

Font Awesomeアイコン活用ガイドライン
概念カテゴリー別の推奨アイコン：
時間・順序：fa-clock, fa-hourglass, fa-calendar, fa-timeline
場所・位置：fa-location-dot, fa-map, fa-compass, fa-globe
人物・組織：fa-user, fa-users, fa-building, fa-sitemap
行動・活動：fa-person-running, fa-gears, fa-hammer, fa-rocket
思考・アイデア：fa-brain, fa-lightbulb, fa-thought-bubble, fa-comments
感情・状態：fa-face-smile, fa-face-sad-tear, fa-heart, fa-temperature-half
成長・変化：fa-seedling, fa-arrow-trend-up, fa-chart-line, fa-diagram-project
問題・課題：fa-triangle-exclamation, fa-circle-question, fa-bug, fa-ban
解決・成功：fa-check, fa-trophy, fa-handshake, fa-key

アイコンサイズの使い分け：
主要概念：3x（fa-3x）
重要キーワード：2x（fa-2x）
補足情報：1x（標準サイズ）
装飾的要素：lg（fa-lg）

アニメーション効果の適切な使い分け：
注目喚起：fa-beat, fa-shake
継続的プロセス：fa-spin, fa-pulse
状態変化：fa-flip, fa-fade
新規情報：fa-bounce

全体的な指針
読み手が自然に視線を移動できる配置（Font Awesomeアイコンで視線誘導）
情報の階層と関連性を視覚的に明確化（階層ごとにアイコンのサイズや色を変える）
手書き風の要素とFont Awesomeアイコンを組み合わせて親しみやすさとプロフェッショナル感を両立
大きなFont Awesomeアイコンを活用した視覚的な記憶に残るデザイン（各セクションに象徴的なアイコンを配置）
フッターに出典情報と関連するFont Awesomeアイコン（fa-book, fa-citation等）を明記

変換する文章/記事
---

【対象トピック】: ${topic}
【想定読者】: ${target_audience}
【重要ポイント】:
${keyPointsText}

上記の内容を、このプロンプトの指示に従って、魅力的なグラフィックレコーディング風HTMLインフォグラフィックに変換してください。Font Awesomeアイコンを豊富に使用し、視覚的で記憶に残るデザインを作成してください。`;
}
function createHtmlFile(args) {
    const { content, filename = `graphic-recording-${Date.now()}.html`, title = "Graphic Recording Infographic" } = args;
    const htmlTemplate = `<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Kaisei+Decol&family=Yomogi&family=Zen+Kurenaido&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Yomogi', cursive;
            background: linear-gradient(135deg, #F2F2F2 0%, #BF807A 100%);
            min-height: 100vh;
            line-height: 1.6;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }
        
        .header {
            text-align: center;
            padding: 40px 0;
            background: rgba(255, 255, 255, 0.9);
            border-radius: 12px;
            margin-bottom: 30px;
            backdrop-filter: blur(10px);
        }
        
        .title {
            font-size: 32px;
            font-weight: bold;
            background: linear-gradient(45deg, #2E578C, #182D40);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 20px;
        }
        
        .content-section {
            background: rgba(255, 255, 255, 0.95);
            border-radius: 12px;
            padding: 30px;
            margin-bottom: 20px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            backdrop-filter: blur(5px);
        }
        
        .icon-large {
            font-size: 3em;
            color: #2E578C;
            margin: 20px;
            animation: fa-beat 2s infinite;
        }
        
        .icon-medium {
            font-size: 2em;
            color: #BF807A;
            margin: 10px;
        }
        
        .highlight {
            background: linear-gradient(120deg, #BF807A 0%, #F2F2F2 100%);
            padding: 2px 8px;
            border-radius: 4px;
            font-weight: bold;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .animate-in {
            animation: fadeInUp 0.8s ease-out;
        }
    </style>
</head>
<body>
    <div class="container">
        <header class="header animate-in">
            <i class="fas fa-palette icon-large"></i>
            <h1 class="title">${title}</h1>
            <i class="fas fa-magic icon-large"></i>
        </header>
        
        <main class="content-section animate-in">
            ${content}
        </main>
        
        <footer class="content-section animate-in">
            <div style="text-align: center;">
                <i class="fas fa-book icon-medium"></i>
                <p>Generated by Maki Graphic Recording MCP</p>
                <i class="fas fa-citation icon-medium"></i>
            </div>
        </footer>
    </div>
    
    <script>
        // Add interactive animations
        document.querySelectorAll('.fas, .far, .fab').forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                icon.style.transform = 'scale(1.2)';
                icon.style.transition = 'transform 0.3s ease';
            });
            
            icon.addEventListener('mouseleave', () => {
                icon.style.transform = 'scale(1)';
            });
        });
    </script>
</body>
</html>`;
    try {
        const outputPath = path.resolve(filename);
        fs.writeFileSync(outputPath, htmlTemplate, 'utf8');
        return {
            success: true,
            filename: outputPath,
            message: `HTML file successfully created: ${outputPath}`
        };
    }
    catch (error) {
        return {
            success: false,
            filename,
            message: `Error creating HTML file: ${error instanceof Error ? error.message : String(error)}`
        };
    }
}
const tools = [
    {
        name: "generate_graphic_recording_prompt",
        description: "Generate a comprehensive Japanese graphic recording-style infographic prompt with Font Awesome icons and detailed design specifications",
        inputSchema: {
            type: "object",
            properties: {
                topic: {
                    type: "string",
                    description: "The main topic or subject for the infographic"
                },
                target_audience: {
                    type: "string",
                    description: "The intended audience for the infographic"
                },
                key_points: {
                    type: "array",
                    items: { type: "string" },
                    description: "Key points to highlight in the infographic"
                },
                output_filename: {
                    type: "string",
                    description: "Optional filename for saving the prompt"
                }
            },
            required: ["topic"]
        }
    },
    {
        name: "create_html_infographic",
        description: "Create an HTML file with graphic recording-style design based on provided content",
        inputSchema: {
            type: "object",
            properties: {
                content: {
                    type: "string",
                    description: "The HTML content to include in the infographic"
                },
                filename: {
                    type: "string",
                    description: "Optional filename for the HTML file"
                },
                title: {
                    type: "string",
                    description: "Title for the HTML page"
                }
            },
            required: ["content"]
        }
    }
];
const server = new Server({
    name: "maki-graphic-recording-mcp",
    version: "1.0.0"
}, { capabilities: { tools: {} } });
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return { tools };
});
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    try {
        if (name === "generate_graphic_recording_prompt") {
            const promptArgs = args;
            const prompt = buildGraphicRecordingPrompt(promptArgs);
            return {
                content: [{
                        type: "text",
                        text: prompt
                    }]
            };
        }
        else if (name === "create_html_infographic") {
            const htmlArgs = args;
            const result = createHtmlFile(htmlArgs);
            return {
                content: [{
                        type: "text",
                        text: `${result.message}\n\nFile created: ${result.filename}\nSuccess: ${result.success}`
                    }]
            };
        }
        else {
            throw new McpError(ErrorCode.MethodNotFound, `Tool not found: ${name}`);
        }
    }
    catch (error) {
        throw new McpError(ErrorCode.InternalError, `Error executing tool: ${error instanceof Error ? error.message : String(error)}`);
    }
});
const transport = new StdioServerTransport();
await server.connect(transport);
