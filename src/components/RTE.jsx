import {Editor} from '@tinymce/tinymce-react'
import {Controller} from 'react-hook-form'
import conf from '../conf/conf'

export default function RTE({name, control, label, defaultValue=""}) {
  return (
    <div className='w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]'>
        {label && <label className='mb-2 block text-sm font-medium text-[var(--text-secondary)]'>
            {label}    
        </label>}
        <Controller
        name={name || "content"}
        control={control}
        render={({field: {onChange}}) => (
            <Editor
            apiKey={conf.tinyMceApiKey}
            initialValue={defaultValue}
            init={{
                height: 500,
                menubar: false,
                skin: 'oxide',
                content_css: 'default',
                branding: false,
                elementpath: false,
                statusbar: false,
                plugins: [
                    'advlist', 'autolink', 'lists', 'link', 'image', 'charmap',
                    'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
                    'insertdatetime', 'media', 'table', 'preview', 'help', 'wordcount',
                ],
                toolbar: 'undo redo | blocks | ' +
                    'bold italic forecolor | alignleft aligncenter ' +
                    'alignright alignjustify | bullist numlist outdent indent | ' +
                    'removeformat | help',
                content_style: 'body { background: #f4ece1; color: #6e6054; font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 15px; line-height: 1.7; padding: 12px; } a { color: #b85a2b; }'
            }}
            onEditorChange={onChange}
            />
        )}
        />
    </div>
  )
}

