import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { atomDark } from 'react-syntax-highlighter/dist/cjs/styles/prism'

const CodeBlock = ({ node, className, children, ...props }: any) => {
    const match = /language-(\w+)/.exec(className || '');
    // Without a language: code inside a sentence, or a plain block. Markdown already puts a <pre> around blocks.
    if (!match) return <code {...props}>{children}</code>

    return (
        <SyntaxHighlighter showLineNumbers style={atomDark} language={match[1]} PreTag="div" customStyle={{ margin: 0, padding: 0, background: 'none' }} {...props}>
            {String(children).replace(/\n$/, '')}
        </SyntaxHighlighter>
    )
}

export default CodeBlock;
