import React from 'react';
import CustomMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkToc from "remark-toc";
import CustomLink from './CustomLink';
import CodeBlock from './CodeBlock';

type MarkdownRendererProps = {
    content: string;
};

const generateSlug = (string: string) => {
    let str = string // string.replace(/^\s+|\s+$/g, "");

    str = str.toLowerCase();
    str = str
        .replace(/[^a-z0-9 -]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
    return str;
};

let components = {
    // Markdown levels render one tag lower (the post title is the h1); classes reproduce the prose size of the original tag.
    h1: ({...props}) => <h2 id={generateSlug(props.children)}
                            className="font-semibold pt-12 text-[2.25em] leading-[1.1111111] mt-0 mb-[0.8888889em] [&_strong]:font-black" {...props}>{props.children}</h2>,
    h2: ({...props}) => <h3 id={generateSlug(props.children)}
                            className="font-semibold pt-12 text-[1.5em] leading-[1.3333333] mt-[2em] mb-[1em] first:mt-0 [h3+&]:mt-0 [h4+&]:mt-0 [&_strong]:font-extrabold" {...props}>{props.children}</h3>,
    h3: ({...props}) => <h4 id={generateSlug(props.children)}
                            className="font-semibold text-[1.25em] leading-[1.6] mt-[1.6em] mb-[0.6em] first:mt-0 [h3+&]:mt-0 [h4+&]:mt-0" {...props}>{props.children}</h4>,
    //p: ({ ...props }) => <p className="text-md " {...props} />,
    img: ({src, alt}: { src?: string | Blob; alt?: string }) => {
        // Resolve relative paths to absolute /blog/ paths so images load
        // correctly during client-side navigation (not just on full reload)
        let resolvedSrc = src;
        if (typeof resolvedSrc === 'string' && resolvedSrc.startsWith('./')) {
            const relPath = resolvedSrc.slice(2);
            resolvedSrc = relPath.startsWith('blog/')
                ? `/${relPath}`
                : `/blog/${relPath}`;
        }

        // Parse custom alt syntax like "width=300 height=200"
        const [altText, width, height] = (alt || "").split("|");

        return (
            <img
                src={resolvedSrc}
                alt={altText?.trim()}
                loading="lazy"
                style={{
                    width: width ? `${width.trim()}px` : "auto",
                    height: height ? `${height.trim()}px` : "auto",
                }}
                className="block mx-auto"
            />
        );
    },
    p: ({...props}) => <p className="font-light" style={{fontSize: '18px'}} {...props} />,
    a: ({...props}) => <CustomLink href={props?.href || '/'}>{props.children}</CustomLink>,
    code: ({...props}) => <CodeBlock {...props} />,
}

export const MarkdownRenderer = ({content}: MarkdownRendererProps) => {
    return (
        <div className="prose dark:prose-invert prose-pre:none max-w-none pt-4 leading-10 bg-bg-base [&>h2+p]:mt-[1.25em] [&>h2+ul]:mt-[1.25em] [&>h2+ol]:mt-[1.25em]">
            <CustomMarkdown
                remarkPlugins={[[remarkGfm], [remarkToc, {heading: "Table of contents", maxDepth: 3}]]}
                components={{...components}}
            >
                {content}
            </CustomMarkdown>
        </div>
    );
}
