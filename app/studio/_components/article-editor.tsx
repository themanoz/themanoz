import {
  BlockTypeSelect,
  BoldItalicUnderlineToggles,
  ChangeCodeMirrorLanguage,
  CodeToggle,
  ConditionalContents,
  CreateLink,
  DiffSourceToggleWrapper,
  InsertCodeBlock,
  InsertImage,
  InsertTable,
  ListsToggle,
  MDXEditor,
  Separator,
  UndoRedo,
  codeBlockPlugin,
  codeMirrorPlugin,
  diffSourcePlugin,
  headingsPlugin,
  imagePlugin,
  linkDialogPlugin,
  linkPlugin,
  listsPlugin,
  markdownShortcutPlugin,
  quotePlugin,
  tablePlugin,
  thematicBreakPlugin,
  toolbarPlugin,
} from "@mdxeditor/editor";
import "@mdxeditor/editor/style.css";

const plugins = [
  headingsPlugin({ allowedHeadingLevels: [2, 3, 4] }),
  listsPlugin(),
  quotePlugin(),
  linkPlugin(),
  linkDialogPlugin(),
  imagePlugin({ disableImageResize: true, allowSetImageDimensions: false }),
  tablePlugin(),
  thematicBreakPlugin(),
  codeBlockPlugin({ defaultCodeBlockLanguage: "ts" }),
  codeMirrorPlugin({ codeBlockLanguages: {
    ts: "TypeScript", tsx: "TSX", js: "JavaScript", sh: "Shell", py: "Python", json: "JSON", sql: "SQL", text: "Plain text",
  } }),
  diffSourcePlugin(),
  markdownShortcutPlugin(),
  toolbarPlugin({
    toolbarClassName: "studio-editor-toolbar",
    toolbarContents: () => (
      <DiffSourceToggleWrapper options={["rich-text", "source"]}>
        <ConditionalContents options={[
          { when: (editor) => editor?.editorType === "codeblock", contents: () => <ChangeCodeMirrorLanguage /> },
          {
            fallback: () => (
              <>
                <UndoRedo />
                <Separator />
                <BlockTypeSelect />
                <BoldItalicUnderlineToggles options={["Bold", "Italic"]} />
                <CodeToggle />
                <Separator />
                <ListsToggle options={["bullet", "number"]} />
                <CreateLink />
                <InsertImage />
                <InsertCodeBlock />
                <InsertTable />
              </>
            ),
          },
        ]} />
      </DiffSourceToggleWrapper>
    ),
  }),
];

export function ArticleEditor({ markdown, onChange, onError }: {
  markdown: string;
  onChange: (markdown: string) => void;
  onError: (message: string) => void;
}) {
  return (
    <MDXEditor
      className="studio-editor"
      contentEditableClassName="studio-editor-content"
      markdown={markdown}
      onChange={(value, initializing) => { if (!initializing) onChange(value); }}
      onError={() => onError("Switch to Markdown source to edit this formatting.")}
      placeholder="Start writing…"
      plugins={plugins}
      suppressHtmlProcessing
    />
  );
}
