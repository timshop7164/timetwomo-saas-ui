import{Cn as e,Jn as t,Tn as n,Vn as r,Xn as u,Xt as a,a as l,i,kn as c,o,s,tt as d}from"./index-BpnaWrk3.js";import{i as f,r as p}from"./AiHandoffPanel-CxbuOKAe.js";import{n as m}from"./site-url-D-cteBgr.js";import{n as h}from"./public-registry-womVRUpq.js";var g=u(r(),1),_=a();function v({files:n,selectedLabel:r,onCopy:u,archiveName:a}){let[l,i]=g.useState(!0),o=r?n[0].path:`QuickSettingsExample.tsx`,s=a??o.replace(/\.tsx$/,`.zip`),f=r??`Quick settings practice`,p=l?`npm.cmd`:`npm`;function h(e,n){return _.jsxs(`div`,{className:`example-beginner-command`,children:[_.jsx(`pre`,{tabIndex:0,"aria-label":t(e),children:_.jsx(`code`,{children:n})}),_.jsxs(d,{type:`button`,variant:`outline`,onClick:()=>void u(n),children:[t(e),` Copy`]})]})}return _.jsxs(`section`,{className:`example-beginner`,"aria-label":t(`Beginner quick start`),children:[_.jsxs(`div`,{className:`example-beginner-intro`,children:[_.jsx(`strong`,{children:`Run the project first without moving files individually.`}),_.jsxs(`p`,{children:[t(r?_.jsxs(_.Fragment,{children:[`Currently selected `,_.jsx(`strong`,{children:t(f)}),` includes the screen and all required UI, styles, and configuration.`]}):`If you are new, run the Quick settings practice project first. To use this block, select Add to an existing project.`),t(` `),`Prepare Node.js, extract the ZIP, and run the two commands in order.`]}),_.jsx(d,{asChild:!0,children:_.jsxs(`a`,{href:m(`starters/`+s),download:s,children:[_.jsx(e,{"aria-hidden":`true`}),`Download starter project ZIP`]})}),_.jsx(`small`,{children:`Includes: selected TSX, shared files, basic UI, theme, configuration, English README, MIT license, and notices`}),_.jsx(`small`,{children:`The ZIP uses the example's default settings. Color, text, and spacing changes made in the composition panel are not included.`})]}),_.jsxs(`div`,{className:`example-beginner-platform`,role:`group`,"aria-label":t(`Your operating system`),children:[_.jsx(d,{type:`button`,variant:l?`default`:`outline`,"aria-pressed":l,onClick:()=>i(!0),children:`Windows`}),_.jsx(d,{type:`button`,variant:l?`outline`:`default`,"aria-pressed":!l,onClick:()=>i(!1),children:`macOS / Linux`})]}),_.jsxs(`ol`,{children:[_.jsxs(`li`,{children:[_.jsx(`h4`,{children:`1. Prepare the development tools once`}),_.jsxs(`p`,{children:[_.jsx(`a`,{href:`https://nodejs.org/en/download`,target:`_blank`,rel:`noreferrer`,children:`Official Node.js download`}),`install 24.x LTS. If already installed, check using the command below. The project is verified on 24.x and requires 22.13 or later.`]}),t(h(`Node version command`,`node --version`)),_.jsxs(`p`,{className:`example-beginner-success`,children:[_.jsx(c,{"aria-hidden":`true`}),`A version beginning with v24 matches the verified environment. If it is still unavailable after installation, close and reopen the terminal.`]}),_.jsxs(`p`,{children:[`If you do not have a code editor,`,t(` `),_.jsx(`a`,{href:`https://code.visualstudio.com/`,target:`_blank`,rel:`noreferrer`,children:`VS Code`}),`install it.`]})]}),_.jsxs(`li`,{children:[_.jsx(`h4`,{children:`2. Extract the entire ZIP and open the project folder`}),_.jsxs(`p`,{children:[`Download the ZIP above and `,_.jsx(`strong`,{children:`extract the entire archive`}),`then in VS Code, `,_.jsx(`strong`,{children:`File → Open Folder`}),`select`,t(` `),_.jsx(`code`,{children:`package.json`}),`choose the folder containing it. Do not edit files directly inside the ZIP.`]}),_.jsxs(`p`,{children:[`Success: the left-hand file list shows `,_.jsx(`code`,{children:`package.json`}),`·`,_.jsx(`code`,{children:`src`}),`·`,_.jsx(`code`,{children:`vite.config.ts`}),`appear together.`]})]}),_.jsxs(`li`,{children:[_.jsx(`h4`,{children:`3. Install the required packages`}),_.jsxs(`p`,{children:[`In VS Code, `,_.jsx(`strong`,{children:`Terminal → New Terminal`}),`then run the following command and wait for it to finish. Initial installation requires internet access.`]}),t(h(`Installation command`,p+` install`)),_.jsxs(`p`,{className:`example-beginner-success`,children:[_.jsx(c,{"aria-hidden":`true`}),`When installation finishes and the command prompt returns, continue to the next step.`]})]}),_.jsxs(`li`,{children:[_.jsx(`h4`,{children:`4. Start the development server and open the page`}),t(h(`Run command`,p+` run dev`)),_.jsxs(`p`,{children:[`In the terminal, `,_.jsx(`strong`,{children:`Local:`}),` open the adjacent URL in your browser. The default is `,_.jsx(`code`,{children:`http://127.0.0.1:5173`}),`and a different port appears if it is already in use. Keep this terminal open. To stop the server, press`,t(` `),_.jsx(`code`,{children:`Ctrl+C`}),`press it.`]}),_.jsxs(`p`,{className:`example-beginner-success`,children:[_.jsx(c,{"aria-hidden":`true`}),_.jsx(`strong`,{children:t(f)}),` Success: the title and example screen appear.`]})]}),_.jsxs(`li`,{children:[_.jsx(`h4`,{children:`5. Change one line of the title`}),_.jsxs(`p`,{children:[_.jsx(`code`,{children:`src/App.tsx`}),`open it and `,_.jsx(`code`,{children:`const pageTitle =`}),`find it. Change only the quoted text to `,_.jsx(`strong`,{children:`My project`}),`and save. On Windows, use `,_.jsx(`code`,{children:`Ctrl+S`}),`, or on macOS,`,t(` `),_.jsx(`code`,{children:`Command+S`}),`.`]}),_.jsxs(`p`,{className:`example-beginner-success`,children:[_.jsx(c,{"aria-hidden":`true`}),`When the browser's main heading becomes My project, your first edit is complete.`]})]}),_.jsxs(`li`,{children:[_.jsx(`h4`,{children:`6. Now edit the selected example`}),_.jsxs(`p`,{children:[`In the starter project,`,t(` `),_.jsxs(`code`,{children:[`src/components/examples/selected-example/`,o]}),`is the selected example's code. Keep shared logic, frame, CSS, and JSON in the same folder. Start with small edits such as titles and descriptions.`]}),_.jsxs(`p`,{children:[`Connect actual saving and login following Service data integration in the guide. When ready to move to another project, use the`,t(` `),_.jsx(`strong`,{children:`Add to an existing project`}),` use the tab.`]})]})]}),_.jsxs(`p`,{children:[`Design is controlled in `,_.jsx(`code`,{children:`src/theme.css`}),`, and edit the selected TSX for structure and behavior. In the ZIP, `,_.jsx(`code`,{children:`START-HERE.md`}),`contains the path from basic components to complete screens. Keep LICENSE and attribution notices when using or redistributing the code.`]}),_.jsxs(`details`,{className:`example-beginner-help`,children:[_.jsx(`summary`,{children:`Check these if you get stuck`}),_.jsxs(`dl`,{children:[_.jsxs(`div`,{children:[_.jsx(`dt`,{children:`node cannot be found`}),_.jsx(`dd`,{children:`After installing Node.js, reopen VS Code and the terminal, then check the version.`})]}),_.jsxs(`div`,{children:[_.jsx(`dt`,{children:`package.json not found / ENOENT`}),_.jsx(`dd`,{children:`Make sure the open folder is the project folder. package.json may be one level deeper.`})]}),_.jsxs(`div`,{children:[_.jsx(`dt`,{children:`npm.ps1 execution is blocked`}),_.jsx(`dd`,{children:`On Windows, use the provided npm.cmd commands. No security policy changes are needed.`})]}),_.jsxs(`div`,{children:[_.jsx(`dt`,{children:`The page is blank or a file cannot be found`}),_.jsx(`dd`,{children:`Extract the entire archive, finish installation, then start the development server. Open its Local URL and initially keep file names and folder locations unchanged.`})]})]})]}),_.jsxs(`details`,{className:`example-beginner-help`,children:[_.jsx(`summary`,{children:`New terminology`}),_.jsxs(`dl`,{children:[_.jsxs(`div`,{children:[_.jsx(`dt`,{children:`TSX`}),_.jsx(`dd`,{children:`A React source file defining screen structure and button behavior.`})]}),_.jsxs(`div`,{children:[_.jsx(`dt`,{children:`Shared logic / shared frame`}),_.jsx(`dd`,{children:`Shared behavior and outer layout used by several examples. The selected TSX imports them internally; do not wrap the example again on your page.`})]}),_.jsxs(`div`,{children:[_.jsx(`dt`,{children:`CSS / JSON / props`}),_.jsx(`dd`,{children:`CSS controls appearance and spacing, JSON holds sample data, and props supply settings to a component.`})]})]})]})]})}function y({files:e,installCommand:n,showQuickStart:r=!0,selectedLabel:u,onCopy:a}){let c=g.useId(),f=function(e){if(!e.length)throw Error(`No example files.`);let t=`src/components/examples/selected-example`,n=e[0],r=e.filter(e=>e.path.endsWith(`.css`)),u=e.filter(e=>/\.[jt]sx?$/.test(e.path)),a=r.map(e=>({path:e.path,importers:u.filter(t=>[...t.content.matchAll(/import\s*(?:[^"'\n]*from\s*)?["'](\.[^"']+\.css)["']/g)].some(t=>t[1]===`./`+e.path)).map(e=>e.path)})),l=`"use client"

import SelectedExample from "@/components/examples/selected-example/`+n.path.replace(/\.[jt]sx?$/,``)+`"
`+a.filter(e=>!e.importers.length).map(e=>`import "@/components/examples/selected-example/`+e.path+`"
`).join(``)+`
export default function ExamplePage() {
  return <SelectedExample />
}
`;return{folder:t,entry:n.path,tree:t+`/
`+e.map((t,n)=>(n===e.length-1?`└─ `:`├─ `)+t.path).join(`
`),usage:l,roles:e.map(e=>({path:e.path,role:e===n?`Selected example imported by the screen`:e.path.endsWith(`Frame.tsx`)?`Shared frame · title, description, spacing, and stylesheet connection`:/-shared\.[jt]sx?$/.test(e.path)?`Shared logic · state, validation, and requests`:e.path.endsWith(`.css`)?`Dedicated styles · layout, colors, and responsive behavior`:e.path.includes(`schema`)&&e.path.endsWith(`.json`)?`Optional · Validate sample data structure`:e.path.endsWith(`.json`)?`Sample data · Example display values`:`Supporting file · imported by another file`})),styleImports:a,hasJson:e.some(e=>e.path.endsWith(`.json`)&&!e.path.includes(`schema`)),hasShared:e.some(e=>/-shared\.[jt]sx?$/.test(e.path)),frame:e.find(e=>e.path.endsWith(`Frame.tsx`))?.path}}(e);return _.jsxs(`details`,{className:`example-setup-guide`,open:!0,children:[_.jsx(`summary`,{children:`File integration and running`}),_.jsx(`a`,{className:`example-install-link`,href:`#learn/installation`,children:`Open the installation and first-run guide →`}),_.jsxs(i,{defaultValue:r?`beginner`:`advanced`,children:[_.jsxs(o,{"aria-label":t(`Choose installation guidance`),children:[t(r)&&t(_.jsx(s,{value:`beginner`,children:`Getting started`})),_.jsx(s,{value:`advanced`,children:`Add to an existing project`})]}),t(r)&&t(_.jsx(l,{value:`beginner`,children:_.jsx(v,{files:e,selectedLabel:u,onCopy:a})})),_.jsxs(l,{value:`advanced`,children:[_.jsxs(`p`,{children:[_.jsx(`strong`,{children:t(f.entry)}),`import it into the screen.`,t(` `),f.hasShared||f.frame?(f.hasShared&&f.frame?t(`Shared logic and frame`):f.frame?t(`Shared frame`):t(`Shared logic`))+t(`are connected internally by the selected TSX; do not render them separately on the page.`):t(`Prepare the basic UI and example files in the order below.`)]}),_.jsxs(`div`,{className:`example-global-theme`,children:[_.jsx(`h4`,{children:`Connect the shared design file first · once per project`}),_.jsx(`p`,{children:`theme.css manages design values for the shared UI and examples. Save it beside the main CSS and add the import below. If installation places it at src/theme.css, adjust the relative path to match. Add the import only once per project.`}),_.jsx(`a`,{href:m(`theme.css`),download:`theme.css`,children:`Download shared theme.css`}),_.jsx(`pre`,{tabIndex:0,"aria-label":t(`Shared theme import`),children:_.jsx(`code`,{children:`@import "./theme.css";`})}),_.jsx(`p`,{children:`Starter ZIPs already connect src/theme.css. Edit it for colors, fonts, spacing, corners, control height, and shadows.`})]}),_.jsxs(`ol`,{children:[_.jsxs(`li`,{children:[_.jsx(`h4`,{children:`1. Install the required basic UI`}),_.jsxs(`p`,{children:[`Run in a project prepared with React, TypeScript, Tailwind v4, and shadcn/Radix. `,_.jsx(`code`,{children:`@/`}),` `,_.jsx(`code`,{children:`src/`}),`as the alias target, and the code's `,_.jsx(`code`,{children:`lucide-react`}),`must also be installed in the project.`]}),t(n?_.jsxs(_.Fragment,{children:[_.jsx(`pre`,{tabIndex:0,"aria-label":t(`Example installation command`),children:_.jsx(`code`,{children:n})}),_.jsx(d,{type:`button`,variant:`outline`,onClick:()=>void a(n),children:`Copy installation command`})]}):_.jsx(`p`,{children:`Use the installation command in the guide to add required basic UI and blocks first.`}))]}),_.jsxs(`li`,{children:[_.jsx(`h4`,{children:`2. Save the listed files together in the same folder`}),_.jsx(`p`,{children:`The folder below is an example layout. Preserve file names and relative paths; use Save file or Copy in each file tab. Update imports if you move files. JSON Schema is optional and is not required at runtime.`}),_.jsx(`pre`,{tabIndex:0,"aria-label":t(`Example folder structure`),children:_.jsx(`code`,{children:f.tree})}),_.jsx(d,{type:`button`,variant:`outline`,onClick:()=>void a(f.tree),children:`Copy folder structure`}),_.jsx(`dl`,{children:t(f.roles.map(e=>_.jsxs(`div`,{children:[_.jsx(`dt`,{children:_.jsx(`code`,{children:e.path})}),_.jsx(`dd`,{children:t(e.role)})]},e.path)))})]}),_.jsxs(`li`,{children:[_.jsx(`h4`,{children:`3. Import the selected TSX into your page`}),_.jsxs(`p`,{children:[`In your React/Vite project, `,_.jsx(`code`,{children:`src/App.tsx`}),` Use the following in the same screen file. With a router, apply it to the page component being displayed. In an existing page, add the import and`,t(` `),_.jsx(`code`,{children:`<SelectedExample />`}),` apply this part.`]}),_.jsx(`pre`,{tabIndex:0,"aria-label":t(`Page integration code`),children:_.jsx(`code`,{children:f.usage})}),_.jsx(d,{type:`button`,variant:`outline`,onClick:()=>void a(f.usage),children:`Copy page integration code`})]}),_.jsxs(`li`,{children:[_.jsx(`h4`,{children:`4. Connect the shared files and data`}),t(f.styleImports.map(e=>_.jsx(`p`,{children:e.importers.length?t(_.jsxs(_.Fragment,{children:[_.jsx(`code`,{children:e.importers.join(`, `)}),`in`,t(` `),_.jsx(`code`,{children:e.path}),`is already imported. You do not need to import the CSS again in the page above.`]})):t(_.jsxs(_.Fragment,{children:[`not loaded automatically `,_.jsx(`code`,{children:e.path}),`has its import included in the integration code above.`]}))},e.path))),t(!f.styleImports.length)&&t(_.jsx(`p`,{children:`This example has no dedicated CSS file. It uses the installed basic UI and your application's theme.`})),t(f.frame)&&t(_.jsxs(`p`,{children:[_.jsx(`code`,{children:f.frame}),`is the shared frame wrapping the example's title, description, and layout. Keep it with the example; do not wrap the selected example in it again on the page.`]})),t(f.hasShared)&&t(_.jsx(`p`,{children:`Shared logic contains state, validation, and request handling reused by multiple examples. Preserve relative imports in the selected TSX. Editing a shared file affects every screen that uses it.`})),t(f.hasJson)&&t(_.jsxs(`p`,{children:[`Sample JSON is imported using a relative path. In TypeScript,`,t(` `),_.jsx(`code`,{children:`compilerOptions.resolveJsonModule`}),t(` `),_.jsx(`code`,{children:`true`}),`as the value. Pass real data through props or replace sample data following Key editable props and Service data integration in the usage guide.`]}))]}),_.jsxs(`li`,{children:[_.jsx(`h4`,{children:`5. Run it and connect your application's behavior`}),_.jsx(`p`,{children:`Start the target project's development server and open the page above. Verify the sample screen first, then connect real data and persistence through the selected example's public props and handlers. Function names and arguments are listed in the usage guide's props table.`}),_.jsx(`p`,{id:c+`-tip`,children:`Copying only the selected TSX may leave shared imports missing. For missing styles, check CSS imports; for JSON errors, check file locations and TypeScript configuration.`})]})]})]})]})]})}function b({itemId:e,entry:n,onCopy:r}){let u=h(e);if(!u||!/^[A-Za-z0-9_.-]+\.tsx$/.test(n))return null;let a=f(e),l=`import SelectedExample from "@/components/nfunction/${e}/${n.replace(/\.tsx$/,``)}"

export default function ExamplePage() {
  return <SelectedExample />
}
`;return _.jsxs(`section`,{className:`public-registry-install`,"aria-label":t(`Install from the public Registry and run`),children:[_.jsx(`h3`,{children:`Install from the public Registry and run it`}),t(!1)&&t(_.jsx(`p`,{role:`note`,children:t(`This version of the NFunction installer is not on npm yet.`)})),_.jsx(`p`,{children:`Installs the selected example's TSX, CSS and support files together with the shared UI it needs. No local server or MCP connection on this computer is needed. The first install needs internet access.`}),_.jsxs(`ol`,{children:[_.jsxs(`li`,{children:[_.jsx(`h4`,{children:`1. Install in your target project`}),_.jsxs(`p`,{children:[`Run this in a React, TypeScript and Tailwind v4 project folder. Existing shadcn projects automatically use the paths and aliases in `,_.jsx(`code`,{children:`components.json`}),`. If that file is missing, run `,_.jsxs(`code`,{children:[`npx `,p,` init`]}),`to create the settings. The NFunction tool installs the source included in its package and does not run the shadcn CLI. `,_.jsx(`code`,{children:`--dry-run`}),`to preview only the changed files.`]}),_.jsx(`pre`,{tabIndex:0,"aria-label":t(`Public Registry install command`),children:_.jsx(`code`,{children:a})}),_.jsx(d,{type:`button`,variant:`outline`,onClick:()=>void r(a),children:`Copy public install command`})]}),_.jsxs(`li`,{children:[_.jsx(`h4`,{children:`2. Connect the installed example to your page`}),_.jsxs(`p`,{children:[`Entry file: `,_.jsxs(`code`,{children:[`src/components/nfunction/`,e,`/`,n]}),`. Paths and import aliases are `,_.jsx(`code`,{children:`timetwomo-saas-ui.json`}),`settings decide the location. By default it is `,_.jsxs(`code`,{children:[`src/components/nfunction/`,e,`/`]}),`is the install location. The shared implementation, CSS and JSON are installed in the same folder, so you do not need to copy them again. The same aliases must also be set in TypeScript and your build tool.`]}),_.jsx(`pre`,{tabIndex:0,"aria-label":t(`Code to connect the public install to your screen`),children:_.jsx(`code`,{children:l})}),_.jsx(d,{type:`button`,variant:`outline`,onClick:()=>void r(l),children:`Copy code to connect the installed example`}),_.jsx(`p`,{children:`If your aliases are different, adjust the import paths to where the files were installed. Do not replace your whole page; connect only the import and component you need.`})]}),_.jsxs(`li`,{children:[_.jsx(`h4`,{children:`3. Check your theme and run`}),_.jsx(`p`,{children:`Your shadcn theme is used as it is, so there is no extra CSS to connect. Only in a new project without a theme, install the default theme with the command below and add the printed import line to your global CSS.`}),_.jsx(`pre`,{tabIndex:0,"aria-label":t(`Install the optional default theme`),children:_.jsx(`code`,{children:f(`saas-ui-theme`)})}),_.jsxs(`p`,{children:[`Run it with your target project's development script. In Windows PowerShell use `,_.jsx(`code`,{children:`npm.cmd run dev`}),`; on macOS/Linux use `,_.jsx(`code`,{children:`npm run dev`}),`is used. Connect real data, routing and saving in the host app.`]})]})]}),_.jsxs(`p`,{children:[`Reapply or update: `,_.jsx(`code`,{children:f(e,`update`)}),`. The same version is reapplied; to use a newer release, change the package version in the command. Files you edited directly are protected by default. After comparing, `,_.jsx(`code`,{children:`--overwrite`}),`makes a backup and overwrites only when you specify it. For natural language edits, the AI tool changes the necessary parts of existing files; update does not perform AI edits. There is no tool fee and no paid AI API call.`]}),_.jsx(`p`,{children:`This uses the public default example. If you need the detailed settings changed in the current preview, use the full code copy or file save options below. You can also keep using the ZIP to run it for the first time.`}),_.jsxs(`p`,{children:[_.jsx(`a`,{href:u.usageUrl,target:`_blank`,rel:`noopener noreferrer`,children:`Public usage guide for the selected example`}),` · `,_.jsx(`a`,{href:`https://timshop7164.github.io/timetwomo-saas-ui/guide/local-mcp.html`,target:`_blank`,rel:`noopener noreferrer`,children:`Local MCP setup and connection guide`})]})]})}var x={"@/sample-data/previews/app.samples.json":{path:`app.samples.json`,content:`{
  "lines": [
    "0,108 20,102 40,112 60,82 80,87 100,63 120,70 140,52 160,63 180,34 200,42 220,20 240,28 260,10 280,22 300,7",
    "0,106 20,94 40,100 60,79 80,94 100,49 120,61 140,44 160,70 180,47 200,25 220,35 240,13 260,23 280,8 300,15",
    "0,100 20,82 40,97 60,64 80,78 100,85 120,55 140,72 160,35 180,42 200,34 220,47 240,20 260,30 280,22 300,8"
  ],
  "collection1": [
    [
      "JK",
      "Jiwoo Kim",
      "Product designer",
      "Administrator"
    ],
    [
      "SH",
      "Harin Seo",
      "Frontend engineer",
      "Member"
    ],
    [
      "MY",
      "Yujin Min",
      "Product manager",
      "Member"
    ]
  ],
  "values": {
    "name": "",
    "email": "",
    "password": "",
    "role": "Member"
  },
  "members": [
    [
      "Jiwoo Kim",
      "jiwoo@acme.design",
      "Administrator",
      "Active"
    ],
    [
      "Harin Seo",
      "harin@acme.design",
      "Member",
      "Active"
    ],
    [
      "Yujin Min",
      "yujin@acme.design",
      "Member",
      "Invited"
    ],
    [
      "Doyun Lee",
      "doyun@acme.design",
      "Viewer",
      "Active"
    ],
    [
      "Seojun Park",
      "seojun@acme.design",
      "Member",
      "Active"
    ],
    [
      "Sua Jung",
      "sua@acme.design",
      "Administrator",
      "Active"
    ],
    [
      "Arin Choi",
      "arin@acme.design",
      "Member",
      "Invited"
    ]
  ],
  "payments": [
    [
      "INV-0107",
      "2026.10.21",
      "₩89,000",
      "Completed"
    ],
    [
      "INV-0106",
      "2026.10.14",
      "₩49,000",
      "Completed"
    ],
    [
      "INV-0105",
      "2026.10.07",
      "₩89,000",
      "Pending"
    ],
    [
      "INV-0104",
      "2026.09.30",
      "₩29,000",
      "Completed"
    ],
    [
      "INV-0103",
      "2026.09.23",
      "₩49,000",
      "Completed"
    ],
    [
      "INV-0102",
      "2026.09.16",
      "₩89,000",
      "Pending"
    ]
  ],
  "projects": [
    [
      "Brand refresh",
      "Jiwoo Kim",
      "Design",
      "In progress"
    ],
    [
      "Website v2",
      "Harin Seo",
      "Development",
      "In progress"
    ],
    [
      "Customer interviews",
      "Yujin Min",
      "Research",
      "Completed"
    ],
    [
      "Onboarding improvements",
      "Seojun Park",
      "Product",
      "Pending"
    ],
    [
      "Mobile prototype",
      "Arin Choi",
      "Design",
      "In progress"
    ],
    [
      "Q3 review",
      "Sua Jung",
      "Operations",
      "Completed"
    ]
  ]
}
`},"@/sample-data/previews/app.schema.json":{path:`app.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "app preview samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "lines",
    "collection1",
    "values",
    "members",
    "payments",
    "projects"
  ],
  "properties": {
    "lines": {
      "type": "array",
      "items": {
        "type": "string"
      }
    },
    "collection1": {
      "type": "array",
      "items": {
        "type": "array",
        "items": {
          "type": "string"
        }
      }
    },
    "values": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "name",
        "email",
        "password",
        "role"
      ],
      "properties": {
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string"
        },
        "password": {
          "type": "string"
        },
        "role": {
          "type": "string"
        }
      }
    },
    "members": {
      "type": "array",
      "items": {
        "type": "array",
        "items": {
          "type": "string"
        }
      }
    },
    "payments": {
      "type": "array",
      "items": {
        "type": "array",
        "items": {
          "type": "string"
        }
      }
    },
    "projects": {
      "type": "array",
      "items": {
        "type": "array",
        "items": {
          "type": "string"
        }
      }
    }
  }
}
`},"@/sample-data/previews/auth-demo.samples.json":{path:`auth-demo.samples.json`,content:`{
  "providers": [
    {
      "id": "google",
      "label": "Google",
      "symbol": "G"
    },
    {
      "id": "github",
      "label": "GitHub",
      "symbol": "⌘"
    },
    {
      "id": "apple",
      "label": "Apple",
      "symbol": "A"
    }
  ],
  "demoVerificationCode": "123456"
}
`},"@/sample-data/previews/auth-demo.schema.json":{path:`auth-demo.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Auth example sample data (not production credentials)",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "providers",
    "demoVerificationCode"
  ],
  "properties": {
    "providers": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string",
            "minLength": 1
          },
          "symbol": {
            "type": "string"
          },
          "disabled": {
            "type": "boolean"
          }
        }
      }
    },
    "demoVerificationCode": {
      "type": "string",
      "pattern": "^[0-9]{6}$"
    }
  }
}
`},"@/sample-data/previews/block-gallery.samples.json":{path:`block-gallery.samples.json`,content:`{
  "projects": [
    {
      "id": "1",
      "name": "Customer dashboard",
      "status": "In progress",
      "owner": "Jiwoo Kim",
      "email": "team1@example.com",
      "note": "Sample data organizing the team's next tasks."
    },
    {
      "id": "2",
      "name": "Brand website",
      "status": "In review",
      "owner": "Harin Seo",
      "email": "team2@example.com",
      "note": "Sample data organizing the team's next tasks."
    },
    {
      "id": "3",
      "name": "Mobile onboarding",
      "status": "Completed",
      "owner": "Yujin Min",
      "email": "team3@example.com",
      "note": "Sample data organizing the team's next tasks."
    },
    {
      "id": "4",
      "name": "Team workspace",
      "status": "In progress",
      "owner": "Jiwoo Kim",
      "email": "team4@example.com",
      "note": "Sample data organizing the team's next tasks."
    },
    {
      "id": "5",
      "name": "Payment experience improvements",
      "status": "In review",
      "owner": "Harin Seo",
      "email": "team5@example.com",
      "note": "Sample data organizing the team's next tasks."
    },
    {
      "id": "6",
      "name": "User research",
      "status": "Completed",
      "owner": "Yujin Min",
      "email": "team6@example.com",
      "note": "Sample data organizing the team's next tasks."
    },
    {
      "id": "7",
      "name": "Quarterly product roadmap",
      "status": "In progress",
      "owner": "Jiwoo Kim",
      "email": "team7@example.com",
      "note": "Sample data organizing the team's next tasks."
    },
    {
      "id": "8",
      "name": "Customer dashboard 8",
      "status": "In review",
      "owner": "Harin Seo",
      "email": "team8@example.com",
      "note": "Sample data organizing the team's next tasks."
    },
    {
      "id": "9",
      "name": "Brand website 9",
      "status": "Completed",
      "owner": "Yujin Min",
      "email": "team9@example.com",
      "note": "Sample data organizing the team's next tasks."
    },
    {
      "id": "10",
      "name": "Mobile onboarding 10",
      "status": "In progress",
      "owner": "Jiwoo Kim",
      "email": "team10@example.com",
      "note": "Sample data organizing the team's next tasks."
    },
    {
      "id": "11",
      "name": "Team workspace 11",
      "status": "In review",
      "owner": "Harin Seo",
      "email": "team11@example.com",
      "note": "Sample data organizing the team's next tasks."
    },
    {
      "id": "12",
      "name": "Payment experience improvements 12",
      "status": "Completed",
      "owner": "Yujin Min",
      "email": "team12@example.com",
      "note": "Sample data organizing the team's next tasks."
    },
    {
      "id": "13",
      "name": "User research 13",
      "status": "In progress",
      "owner": "Jiwoo Kim",
      "email": "team13@example.com",
      "note": "Sample data organizing the team's next tasks."
    }
  ],
  "newOptions": {
    "workspace-settings": {
      "title": "Unified settings",
      "readOnly": false,
      "pageSize": 6,
      "layout": "tabs"
    },
    "file-manager": {
      "title": "File management",
      "readOnly": false,
      "pageSize": 6,
      "layout": "list"
    },
    "data-query-workbench": {
      "title": "Detailed query and results table",
      "readOnly": false,
      "pageSize": 20,
      "layout": "stacked"
    }
  },
  "collection1": [
    [
      "preview",
      "Preview"
    ],
    [
      "usage",
      "Usage guide"
    ],
    [
      "source",
      "Installation source"
    ]
  ],
  "values": [
    "preview",
    "usage",
    "source"
  ]
}
`},"@/sample-data/previews/block-gallery.schema.json":{path:`block-gallery.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "block-gallery preview samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "projects",
    "newOptions",
    "collection1",
    "values"
  ],
  "properties": {
    "projects": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "status",
          "owner",
          "email",
          "note"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "status": {
            "type": "string"
          },
          "owner": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "note": {
            "type": "string"
          }
        }
      }
    },
    "newOptions": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "workspace-settings",
        "file-manager",
        "data-query-workbench"
      ],
      "properties": {
        "workspace-settings": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "title",
            "readOnly",
            "pageSize",
            "layout"
          ],
          "properties": {
            "title": {
              "type": "string"
            },
            "readOnly": {
              "type": "boolean"
            },
            "pageSize": {
              "type": "integer"
            },
            "layout": {
              "type": "string"
            }
          }
        },
        "file-manager": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "title",
            "readOnly",
            "pageSize",
            "layout"
          ],
          "properties": {
            "title": {
              "type": "string"
            },
            "readOnly": {
              "type": "boolean"
            },
            "pageSize": {
              "type": "integer"
            },
            "layout": {
              "type": "string"
            }
          }
        },
        "data-query-workbench": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "title",
            "readOnly",
            "pageSize",
            "layout"
          ],
          "properties": {
            "title": {
              "type": "string"
            },
            "readOnly": {
              "type": "boolean"
            },
            "pageSize": {
              "type": "integer"
            },
            "layout": {
              "type": "string"
            }
          }
        }
      }
    },
    "collection1": {
      "type": "array",
      "items": {
        "type": "array",
        "items": {
          "type": "string"
        }
      }
    },
    "values": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
`},"@/sample-data/previews/centered-layout.samples.json":{path:`centered-layout.samples.json`,content:`{
  "profile": {
    "name": "",
    "email": ""
  }
}
`},"@/sample-data/previews/centered-layout.schema.json":{path:`centered-layout.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "profile"
  ],
  "properties": {
    "profile": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "name",
        "email"
      ],
      "properties": {
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string"
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "centered-layout"
}
`},"@/sample-data/previews/change-plan.samples.json":{path:`change-plan.samples.json`,content:`{
  "plans": [
    {
      "id": "free",
      "name": "Free",
      "monthlyPrice": 0,
      "annualMonthlyPrice": 0,
      "currency": "KRW",
      "features": [
        "3 personal projects",
        "1 member",
        "Core features"
      ]
    },
    {
      "id": "pro",
      "name": "Pro",
      "monthlyPrice": 29000,
      "annualMonthlyPrice": 23200,
      "currency": "KRW",
      "features": [
        "100 projects",
        "10 members",
        "Advanced analytics"
      ],
      "recommended": true
    },
    {
      "id": "business",
      "name": "Business",
      "monthlyPrice": 79000,
      "annualMonthlyPrice": 63200,
      "currency": "KRW",
      "features": [
        "Unlimited projects",
        "30 members",
        "Team management and permissions"
      ]
    }
  ],
  "currentPlanId": "pro",
  "targetPlanId": "business"
}
`},"@/sample-data/previews/change-plan.schema.json":{path:`change-plan.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "plans",
    "currentPlanId",
    "targetPlanId"
  ],
  "properties": {
    "plans": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "monthlyPrice",
          "annualMonthlyPrice",
          "currency",
          "features"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "name": {
            "type": "string",
            "minLength": 1
          },
          "monthlyPrice": {
            "type": "number",
            "minimum": 0
          },
          "annualMonthlyPrice": {
            "type": "number",
            "minimum": 0
          },
          "currency": {
            "type": "string",
            "minLength": 1
          },
          "features": {
            "type": "array",
            "items": {
              "type": "string",
              "minLength": 1
            }
          },
          "recommended": {
            "type": "boolean"
          }
        }
      }
    },
    "currentPlanId": {
      "type": "string",
      "minLength": 1
    },
    "targetPlanId": {
      "type": "string",
      "minLength": 1
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "change-plan"
}
`},"@/sample-data/previews/command-search.samples.json":{path:`command-search.samples.json`,content:`{
  "commands": [
    {
      "id": "command-0",
      "label": "Create project",
      "keywords": [
        "new",
        "create"
      ]
    },
    {
      "id": "command-1",
      "label": "Invite a teammate",
      "keywords": [
        "invite"
      ]
    },
    {
      "id": "command-2",
      "label": "View payment history",
      "keywords": [
        "billing",
        "payments"
      ]
    },
    {
      "id": "command-3",
      "label": "Profile settings",
      "keywords": [
        "profile",
        "settings"
      ]
    },
    {
      "id": "command-4",
      "label": "Open help",
      "keywords": [
        "help",
        "support"
      ]
    }
  ]
}
`},"@/sample-data/previews/command-search.schema.json":{path:`command-search.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "commands"
  ],
  "properties": {
    "commands": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string"
          },
          "keywords": {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "disabled": {
            "type": "boolean"
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/content-state-example.samples.json":{path:`content-state-example.samples.json`,content:`{
  "states": [
    {
      "state": "empty",
      "title": "No items have been added yet.",
      "description": "Create your first item to get started."
    },
    {
      "state": "loading",
      "title": "Loading data.",
      "description": "Please wait."
    },
    {
      "state": "error",
      "title": "Could not load data.",
      "description": "Your previous input is preserved for retry."
    }
  ],
  "complete": "Sample action complete. Connect real data through application callbacks."
}
`},"@/sample-data/previews/content-state-example.schema.json":{path:`content-state-example.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "content-state-example samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "states",
    "complete"
  ],
  "properties": {
    "states": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "state",
          "title",
          "description"
        ],
        "properties": {
          "state": {
            "type": "string"
          },
          "title": {
            "type": "string"
          },
          "description": {
            "type": "string"
          }
        }
      }
    },
    "complete": {
      "type": "string"
    }
  }
}
`},"@/sample-data/previews/context-tooltip.samples.json":{path:`context-tooltip.samples.json`,content:`{
  "labels": {
    "favorite": "Favorite project",
    "archive": "Archive project",
    "saveHint": "Save to a frequently used project",
    "removeHint": "Remove from favorites",
    "archiveHint": "Move project to archive"
  }
}
`},"@/sample-data/previews/context-tooltip.schema.json":{path:`context-tooltip.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "labels"
  ],
  "properties": {
    "labels": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "favorite",
        "archive",
        "saveHint",
        "removeHint",
        "archiveHint"
      ],
      "properties": {
        "favorite": {
          "type": "string",
          "minLength": 1
        },
        "archive": {
          "type": "string",
          "minLength": 1
        },
        "saveHint": {
          "type": "string",
          "minLength": 1
        },
        "removeHint": {
          "type": "string",
          "minLength": 1
        },
        "archiveHint": {
          "type": "string",
          "minLength": 1
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "context-tooltip"
}
`},"@/sample-data/previews/customer-manager.samples.json":{path:`customer-manager.samples.json`,content:`{
  "owners": [
    "Jiwoo Kim",
    "Harin Seo",
    "Yujin Min"
  ],
  "initialItems": [
    {
      "id": 1,
      "name": "Acme Studio",
      "owner": "Jiwoo Kim",
      "status": "New",
      "email": "team1@example.com",
      "note": "Confirm the team's requirements and schedule at the next meeting."
    },
    {
      "id": 2,
      "name": "May Design",
      "owner": "Harin Seo",
      "status": "In discussion",
      "email": "team2@example.com",
      "note": "Confirm the team's requirements and schedule at the next meeting."
    },
    {
      "id": 3,
      "name": "Grove Tech",
      "owner": "Yujin Min",
      "status": "Contract",
      "email": "team3@example.com",
      "note": "Confirm the team's requirements and schedule at the next meeting."
    },
    {
      "id": 4,
      "name": "Mono Studio",
      "owner": "Jiwoo Kim",
      "status": "New",
      "email": "team4@example.com",
      "note": "Confirm the team's requirements and schedule at the next meeting."
    },
    {
      "id": 5,
      "name": "Light Works",
      "owner": "Harin Seo",
      "status": "In discussion",
      "email": "team5@example.com",
      "note": "Confirm the team's requirements and schedule at the next meeting."
    },
    {
      "id": 6,
      "name": "Staple Team",
      "owner": "Yujin Min",
      "status": "Contract",
      "email": "team6@example.com",
      "note": "Confirm the team's requirements and schedule at the next meeting."
    },
    {
      "id": 7,
      "name": "Northlab",
      "owner": "Jiwoo Kim",
      "status": "New",
      "email": "team7@example.com",
      "note": "Confirm the team's requirements and schedule at the next meeting."
    },
    {
      "id": 8,
      "name": "Cloud Nine",
      "owner": "Harin Seo",
      "status": "In discussion",
      "email": "team8@example.com",
      "note": "Confirm the team's requirements and schedule at the next meeting."
    },
    {
      "id": 9,
      "name": "Leaf Company",
      "owner": "Yujin Min",
      "status": "Contract",
      "email": "team9@example.com",
      "note": "Confirm the team's requirements and schedule at the next meeting."
    },
    {
      "id": 10,
      "name": "Blue Point",
      "owner": "Jiwoo Kim",
      "status": "New",
      "email": "team10@example.com",
      "note": "Confirm the team's requirements and schedule at the next meeting."
    },
    {
      "id": 11,
      "name": "Polaris",
      "owner": "Harin Seo",
      "status": "In discussion",
      "email": "team11@example.com",
      "note": "Confirm the team's requirements and schedule at the next meeting."
    },
    {
      "id": 12,
      "name": "Creative partners designing customer experiences across regions",
      "owner": "Yujin Min",
      "status": "Contract",
      "email": "team12@example.com",
      "note": "Confirm the team's requirements and schedule at the next meeting."
    },
    {
      "id": 13,
      "name": "Object",
      "owner": "Jiwoo Kim",
      "status": "New",
      "email": "team13@example.com",
      "note": "Confirm the team's requirements and schedule at the next meeting."
    },
    {
      "id": 14,
      "name": "Bridge",
      "owner": "Harin Seo",
      "status": "In discussion",
      "email": "team14@example.com",
      "note": "Confirm the team's requirements and schedule at the next meeting."
    }
  ]
}
`},"@/sample-data/previews/customer-manager.schema.json":{path:`customer-manager.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "customer-manager",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "owners",
    "initialItems"
  ],
  "properties": {
    "owners": {
      "type": "array",
      "items": {
        "type": "string"
      }
    },
    "initialItems": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "owner",
          "status",
          "email",
          "note"
        ],
        "properties": {
          "id": {
            "type": "integer"
          },
          "name": {
            "type": "string"
          },
          "owner": {
            "type": "string"
          },
          "status": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "note": {
            "type": "string"
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/date-demo.samples.json":{path:`date-demo.samples.json`,content:`{
  "referenceDate": "2026-10-23"
}
`},"@/sample-data/previews/date-demo.schema.json":{path:`date-demo.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "calendar sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "referenceDate"
  ],
  "properties": {
    "referenceDate": {
      "type": "string"
    }
  }
}
`},"@/sample-data/previews/default-open-accordion.samples.json":{path:`default-open-accordion.samples.json`,content:`{
  "items": [
    {
      "id": "demo",
      "question": "Does this demo connect to a real service?",
      "answer": "The default example uses browser memory. Connect your service handlers for real persistence and authorization."
    },
    {
      "id": "theme",
      "question": "Can I change the component theme?",
      "answer": "Compare colors and light/dark modes using the site's composition panel and theme controls. Supplied code follows your application's theme variables."
    },
    {
      "id": "source",
      "question": "Where can I find the example source?",
      "answer": "In the Code tab, review and save the selected screen, shared logic, frame, CSS, JSON, and schema together."
    }
  ]
}
`},"@/sample-data/previews/default-open-accordion.schema.json":{path:`default-open-accordion.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "items"
  ],
  "properties": {
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "question",
          "answer"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "question": {
            "type": "string",
            "minLength": 1
          },
          "answer": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "default-open-accordion"
}
`},"@/sample-data/previews/delete-confirmation.samples.json":{path:`delete-confirmation.samples.json`,content:`{
  "project": {
    "id": "brand-renewal",
    "name": "Brand refresh",
    "description": "12 files · 4 members"
  }
}
`},"@/sample-data/previews/delete-confirmation.schema.json":{path:`delete-confirmation.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "delete-confirmation",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "project"
  ],
  "properties": {
    "project": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "id",
        "name",
        "description"
      ],
      "properties": {
        "id": {
          "type": "string",
          "minLength": 1
        },
        "name": {
          "type": "string",
          "minLength": 1
        },
        "description": {
          "type": "string",
          "minLength": 1
        }
      }
    }
  }
}
`},"@/sample-data/previews/details-sheet.samples.json":{path:`details-sheet.samples.json`,content:`{
  "project": {
    "id": "customer-dashboard",
    "name": "Customer dashboard",
    "ownerId": "jiwoo",
    "statusId": "active",
    "dueDate": "2026-11-30",
    "completed": 18,
    "total": 24,
    "description": "A dashboard bringing everyday team information together. View key metrics and customer activity."
  },
  "owners": [
    {
      "id": "jiwoo",
      "label": "Jiwoo Kim"
    },
    {
      "id": "harin",
      "label": "Harin Seo"
    },
    {
      "id": "yujin",
      "label": "Yujin Min"
    }
  ],
  "statuses": [
    {
      "id": "active",
      "label": "In progress"
    },
    {
      "id": "review",
      "label": "In review"
    },
    {
      "id": "done",
      "label": "Completed"
    }
  ]
}
`},"@/sample-data/previews/details-sheet.schema.json":{path:`details-sheet.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "project",
    "owners",
    "statuses"
  ],
  "properties": {
    "project": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "id",
        "name",
        "ownerId",
        "statusId",
        "dueDate",
        "completed",
        "total",
        "description"
      ],
      "properties": {
        "id": {
          "type": "string",
          "minLength": 1
        },
        "name": {
          "type": "string",
          "minLength": 1
        },
        "ownerId": {
          "type": "string",
          "minLength": 1
        },
        "statusId": {
          "type": "string",
          "minLength": 1
        },
        "dueDate": {
          "type": "string",
          "minLength": 1
        },
        "completed": {
          "type": "number",
          "minimum": 0
        },
        "total": {
          "type": "number",
          "minimum": 0
        },
        "description": {
          "type": "string",
          "minLength": 1
        }
      }
    },
    "owners": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    },
    "statuses": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "details-sheet"
}
`},"@/sample-data/previews/dual-navigation-layout.samples.json":{path:`dual-navigation-layout.samples.json`,content:`{
  "sections": [
    {
      "id": "projects",
      "label": "Project",
      "description": "Turn your ideas into the next result.",
      "subsections": [
        {
          "id": "all",
          "label": "All projects"
        },
        {
          "id": "active",
          "label": "In progress"
        },
        {
          "id": "archived",
          "label": "Archive"
        }
      ],
      "cards": [
        {
          "id": "dashboard",
          "title": "Customer dashboard",
          "description": "Design team · In progress",
          "groupId": "active"
        },
        {
          "id": "brand",
          "title": "Brand website",
          "description": "Product team · In progress",
          "groupId": "active"
        },
        {
          "id": "mobile",
          "title": "Mobile app",
          "description": "Development team · Archived",
          "groupId": "archived"
        }
      ]
    },
    {
      "id": "activity",
      "label": "Team activity",
      "description": "See the changes your team has made together.",
      "subsections": [
        {
          "id": "all",
          "label": "All activity"
        },
        {
          "id": "comments",
          "label": "Comments"
        },
        {
          "id": "changes",
          "label": "Change history"
        }
      ],
      "cards": [
        {
          "id": "feedback",
          "title": "Design feedback received",
          "description": "Check the latest feedback.",
          "groupId": "comments"
        },
        {
          "id": "done",
          "title": "Tasks completed this week",
          "description": "Check your team's progress.",
          "groupId": "changes"
        }
      ]
    },
    {
      "id": "settings",
      "label": "Settings",
      "description": "Create a workspace that fits your team.",
      "subsections": [
        {
          "id": "all",
          "label": "All settings"
        },
        {
          "id": "general",
          "label": "General"
        },
        {
          "id": "notifications",
          "label": "Notifications"
        }
      ],
      "cards": [
        {
          "id": "workspace",
          "title": "Workspace information",
          "description": "Basic information used by your team.",
          "groupId": "general"
        },
        {
          "id": "notice",
          "title": "Notification preferences",
          "description": "See only the updates you need.",
          "groupId": "notifications"
        }
      ]
    }
  ]
}
`},"@/sample-data/previews/dual-navigation-layout.schema.json":{path:`dual-navigation-layout.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "sections"
  ],
  "properties": {
    "sections": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "description",
          "subsections",
          "cards"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string",
            "minLength": 1
          },
          "description": {
            "type": "string",
            "minLength": 1
          },
          "subsections": {
            "type": "array",
            "items": {
              "type": "object",
              "additionalProperties": false,
              "required": [
                "id",
                "label"
              ],
              "properties": {
                "id": {
                  "type": "string",
                  "minLength": 1
                },
                "label": {
                  "type": "string",
                  "minLength": 1
                }
              }
            }
          },
          "cards": {
            "type": "array",
            "items": {
              "type": "object",
              "additionalProperties": false,
              "required": [
                "id",
                "title",
                "description",
                "groupId"
              ],
              "properties": {
                "id": {
                  "type": "string",
                  "minLength": 1
                },
                "title": {
                  "type": "string",
                  "minLength": 1
                },
                "description": {
                  "type": "string",
                  "minLength": 1
                },
                "groupId": {
                  "type": "string",
                  "minLength": 1
                }
              }
            }
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "dual-navigation-layout"
}
`},"@/sample-data/previews/edit-sheet.samples.json":{path:`edit-sheet.samples.json`,content:`{
  "project": {
    "id": "customer-dashboard",
    "name": "Customer dashboard",
    "ownerId": "jiwoo",
    "statusId": "active",
    "dueDate": "2026-11-30",
    "completed": 18,
    "total": 24,
    "description": "A dashboard bringing everyday team information together. View key metrics and customer activity."
  },
  "owners": [
    {
      "id": "jiwoo",
      "label": "Jiwoo Kim"
    },
    {
      "id": "harin",
      "label": "Harin Seo"
    },
    {
      "id": "yujin",
      "label": "Yujin Min"
    }
  ],
  "statuses": [
    {
      "id": "active",
      "label": "In progress"
    },
    {
      "id": "review",
      "label": "In review"
    },
    {
      "id": "done",
      "label": "Completed"
    }
  ]
}
`},"@/sample-data/previews/edit-sheet.schema.json":{path:`edit-sheet.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "project",
    "owners",
    "statuses"
  ],
  "properties": {
    "project": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "id",
        "name",
        "ownerId",
        "statusId",
        "dueDate",
        "completed",
        "total",
        "description"
      ],
      "properties": {
        "id": {
          "type": "string",
          "minLength": 1
        },
        "name": {
          "type": "string",
          "minLength": 1
        },
        "ownerId": {
          "type": "string",
          "minLength": 1
        },
        "statusId": {
          "type": "string",
          "minLength": 1
        },
        "dueDate": {
          "type": "string",
          "minLength": 1
        },
        "completed": {
          "type": "number",
          "minimum": 0
        },
        "total": {
          "type": "number",
          "minimum": 0
        },
        "description": {
          "type": "string",
          "minLength": 1
        }
      }
    },
    "owners": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    },
    "statuses": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "edit-sheet"
}
`},"@/sample-data/previews/empty-project-state.samples.json":{path:`empty-project-state.samples.json`,content:`{
  "project": {
    "id": "first-project",
    "name": "First project"
  }
}
`},"@/sample-data/previews/empty-project-state.schema.json":{path:`empty-project-state.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "empty-project-state",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "project"
  ],
  "properties": {
    "project": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "id",
        "name"
      ],
      "properties": {
        "id": {
          "type": "string",
          "minLength": 1
        },
        "name": {
          "type": "string",
          "minLength": 1
        }
      }
    }
  }
}
`},"@/sample-data/previews/expanded-block-preview.samples.json":{path:`expanded-block-preview.samples.json`,content:`{
  "profile": {
    "name": "Jiwoo Kim",
    "email": "jiwoo@example.com",
    "bio": "Turning complex problems into comfortable experiences."
  },
  "customers": [
    {
      "id": "1",
      "name": "Studio Arc",
      "company": "Acme Studio",
      "email": "contact0@example.com",
      "phone": "02-0000-0000",
      "owner": "Jiwoo Kim",
      "status": "Prospect",
      "note": "Example contacts maintained together by the team."
    },
    {
      "id": "2",
      "name": "Nova Design",
      "company": "Nova Design",
      "email": "contact1@example.com",
      "phone": "02-0000-0000",
      "owner": "Harin Seo",
      "status": "In progress",
      "note": "Example contacts maintained together by the team."
    },
    {
      "id": "3",
      "name": "Monolab",
      "company": "Mono Lab",
      "email": "contact2@example.com",
      "phone": "02-0000-0000",
      "owner": "Jiwoo Kim",
      "status": "Customer",
      "note": "Example contacts maintained together by the team."
    },
    {
      "id": "4",
      "name": "Flow Partners",
      "company": "Acme Studio",
      "email": "contact3@example.com",
      "phone": "02-0000-0000",
      "owner": "Harin Seo",
      "status": "Prospect",
      "note": "Example contacts maintained together by the team."
    },
    {
      "id": "5",
      "name": "Studio Arc 5",
      "company": "Nova Design",
      "email": "contact4@example.com",
      "phone": "02-0000-0000",
      "owner": "Jiwoo Kim",
      "status": "In progress",
      "note": "Example contacts maintained together by the team."
    },
    {
      "id": "6",
      "name": "Nova Design 6",
      "company": "Mono Lab",
      "email": "contact5@example.com",
      "phone": "02-0000-0000",
      "owner": "Harin Seo",
      "status": "Customer",
      "note": "Example contacts maintained together by the team."
    },
    {
      "id": "7",
      "name": "Monolab 7",
      "company": "Acme Studio",
      "email": "contact6@example.com",
      "phone": "02-0000-0000",
      "owner": "Jiwoo Kim",
      "status": "Prospect",
      "note": "Example contacts maintained together by the team."
    },
    {
      "id": "8",
      "name": "Flow Partners 8",
      "company": "Nova Design",
      "email": "contact7@example.com",
      "phone": "02-0000-0000",
      "owner": "Harin Seo",
      "status": "In progress",
      "note": "Example contacts maintained together by the team."
    },
    {
      "id": "9",
      "name": "Studio Arc 9",
      "company": "Mono Lab",
      "email": "contact8@example.com",
      "phone": "02-0000-0000",
      "owner": "Jiwoo Kim",
      "status": "Customer",
      "note": "Example contacts maintained together by the team."
    },
    {
      "id": "10",
      "name": "Nova Design 10",
      "company": "Acme Studio",
      "email": "contact9@example.com",
      "phone": "02-0000-0000",
      "owner": "Harin Seo",
      "status": "Prospect",
      "note": "Example contacts maintained together by the team."
    },
    {
      "id": "11",
      "name": "Monolab 11",
      "company": "Nova Design",
      "email": "contact10@example.com",
      "phone": "02-0000-0000",
      "owner": "Jiwoo Kim",
      "status": "In progress",
      "note": "Example contacts maintained together by the team."
    },
    {
      "id": "12",
      "name": "Flow Partners 12",
      "company": "Mono Lab",
      "email": "contact11@example.com",
      "phone": "02-0000-0000",
      "owner": "Harin Seo",
      "status": "Customer",
      "note": "Example contacts maintained together by the team."
    },
    {
      "id": "13",
      "name": "Studio Arc 13",
      "company": "Acme Studio",
      "email": "contact12@example.com",
      "phone": "02-0000-0000",
      "owner": "Jiwoo Kim",
      "status": "Prospect",
      "note": "Example contacts maintained together by the team."
    }
  ],
  "members": [
    {
      "id": "self",
      "name": "Jiwoo Kim",
      "email": "jiwoo@example.com",
      "role": "admin",
      "status": "active"
    },
    {
      "id": "admin2",
      "name": "Yujin Min",
      "email": "yujin@example.com",
      "role": "admin",
      "status": "active"
    },
    {
      "id": "editor",
      "name": "Harin Seo",
      "email": "harin@example.com",
      "role": "editor",
      "status": "active"
    },
    {
      "id": "viewer",
      "name": "Doyun Lee",
      "email": "doyun@example.com",
      "role": "viewer",
      "status": "active"
    },
    {
      "id": "invite",
      "name": "Sua Jung",
      "email": "sua@example.com",
      "role": "editor",
      "status": "invited"
    },
    {
      "id": "disabled",
      "name": "Seojun Park",
      "email": "seojun@example.com",
      "role": "viewer",
      "status": "disabled"
    }
  ],
  "dashboardMetrics": [
    {
      "id": "projects",
      "label": "Active projects",
      "baseValue": 12,
      "scale": true,
      "suffix": "",
      "change": "+18% vs. previous period",
      "chartTitle": "Project trend",
      "chartOffset": 0
    },
    {
      "id": "tasks",
      "label": "Completed tasks",
      "baseValue": 46,
      "scale": true,
      "suffix": "",
      "change": "+12% vs. previous period",
      "chartTitle": "Completed task trend",
      "chartOffset": 30
    },
    {
      "id": "members",
      "label": "Active teammates",
      "baseValue": 8,
      "scale": false,
      "suffix": " people",
      "change": "+2 people this week",
      "chartTitle": "Team activity trend",
      "chartOffset": -5
    }
  ],
  "dashboardSeries": [
    12,
    18,
    14,
    24,
    19,
    32,
    28
  ],
  "dashboardActivities": [
    {
      "id": "1",
      "title": "Design review completed.",
      "description": "Brand dashboard · Design team",
      "time": "Just now"
    },
    {
      "id": "2",
      "title": "New project started.",
      "description": "Team workspace · Jiwoo Kim",
      "time": "1 hour ago"
    },
    {
      "id": "3",
      "title": "Customer information updated.",
      "description": "Customer management · Harin Seo",
      "time": "2 hours ago"
    }
  ]
}
`},"@/sample-data/previews/expanded-block-preview.schema.json":{path:`expanded-block-preview.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Expanded block preview samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "profile",
    "customers",
    "members",
    "dashboardMetrics",
    "dashboardSeries",
    "dashboardActivities"
  ],
  "properties": {
    "profile": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "name",
        "email",
        "bio"
      ],
      "properties": {
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string"
        },
        "bio": {
          "type": "string"
        }
      }
    },
    "customers": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "company",
          "email",
          "phone",
          "owner",
          "status",
          "note"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "company": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "phone": {
            "type": "string"
          },
          "owner": {
            "type": "string"
          },
          "status": {
            "type": "string"
          },
          "note": {
            "type": "string"
          }
        }
      }
    },
    "members": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "email",
          "role",
          "status"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "role": {
            "type": "string"
          },
          "status": {
            "type": "string"
          }
        }
      }
    },
    "dashboardMetrics": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "baseValue",
          "scale",
          "suffix",
          "change",
          "chartTitle",
          "chartOffset"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "baseValue": {
            "type": "integer"
          },
          "scale": {
            "type": "boolean"
          },
          "suffix": {
            "type": "string"
          },
          "change": {
            "type": "string"
          },
          "chartTitle": {
            "type": "string"
          },
          "chartOffset": {
            "type": "integer"
          }
        }
      }
    },
    "dashboardSeries": {
      "type": "array",
      "items": {
        "type": "integer"
      }
    },
    "dashboardActivities": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "title",
          "description",
          "time"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "title": {
            "type": "string"
          },
          "description": {
            "type": "string"
          },
          "time": {
            "type": "string"
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/filter-sheet.samples.json":{path:`filter-sheet.samples.json`,content:`{
  "projects": [
    {
      "id": "customer-dashboard",
      "name": "Customer dashboard",
      "ownerId": "jiwoo",
      "statusId": "active"
    },
    {
      "id": "brand-renewal",
      "name": "Brand refresh",
      "ownerId": "harin",
      "statusId": "review"
    },
    {
      "id": "mobile-app",
      "name": "Mobile app",
      "ownerId": "jiwoo",
      "statusId": "done"
    }
  ],
  "statuses": [
    {
      "id": "active",
      "label": "In progress"
    },
    {
      "id": "review",
      "label": "In review"
    },
    {
      "id": "done",
      "label": "Completed"
    }
  ],
  "currentUserId": "jiwoo"
}
`},"@/sample-data/previews/filter-sheet.schema.json":{path:`filter-sheet.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "projects",
    "statuses",
    "currentUserId"
  ],
  "properties": {
    "projects": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "ownerId",
          "statusId"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "name": {
            "type": "string",
            "minLength": 1
          },
          "ownerId": {
            "type": "string",
            "minLength": 1
          },
          "statusId": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    },
    "statuses": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    },
    "currentUserId": {
      "type": "string",
      "minLength": 1
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "filter-sheet"
}
`},"@/sample-data/previews/form-feedback-example.samples.json":{path:`form-feedback-example.samples.json`,content:`{
  "draft": {
    "name": "",
    "email": ""
  }
}
`},"@/sample-data/previews/form-feedback-example.schema.json":{path:`form-feedback-example.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "form-feedback-example preview samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "draft"
  ],
  "properties": {
    "draft": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "name",
        "email"
      ],
      "properties": {
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string"
        }
      }
    }
  }
}
`},"@/sample-data/previews/forms-demo.samples.json":{path:`forms-demo.samples.json`,content:`{
  "draft": {
    "name": "",
    "email": "",
    "role": "member",
    "updates": true
  },
  "roles": [
    {
      "value": "member",
      "label": "Member",
      "description": "You can create and edit projects."
    },
    {
      "value": "admin",
      "label": "Administrator",
      "description": "You can manage members and workspace settings."
    },
    {
      "value": "viewer",
      "label": "Viewer",
      "description": "You can view permitted projects."
    }
  ]
}
`},"@/sample-data/previews/forms-demo.schema.json":{path:`forms-demo.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Forms demo sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "draft",
    "roles"
  ],
  "properties": {
    "draft": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "name",
        "email",
        "role",
        "updates"
      ],
      "properties": {
        "name": {
          "type": "string",
          "maxLength": 80
        },
        "email": {
          "type": "string",
          "maxLength": 254
        },
        "role": {
          "type": "string",
          "minLength": 1
        },
        "updates": {
          "type": "boolean"
        }
      }
    },
    "roles": {
      "type": "array",
      "maxItems": 20,
      "uniqueItems": true,
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "value",
          "label",
          "description"
        ],
        "properties": {
          "value": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string",
            "minLength": 1
          },
          "description": {
            "type": "string"
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/header-navigation.samples.json":{path:`header-navigation.samples.json`,content:`{
  "items": [
    {
      "id": "dashboard",
      "label": "Dashboard",
      "icon": "dashboard",
      "description": "Completed tasks increased by 12 this week.",
      "value": "24",
      "metricLabel": "Tasks in progress"
    },
    {
      "id": "projects",
      "label": "Project",
      "icon": "projects",
      "description": "A space to gather your team's next ideas.",
      "value": "8",
      "metricLabel": "Projects in progress"
    },
    {
      "id": "team",
      "label": "Team members",
      "icon": "team",
      "description": "Different perspectives make better products.",
      "value": "6",
      "metricLabel": "Your teammates"
    }
  ],
  "workspaces": [
    {
      "id": "workspace-0",
      "label": "Acme Studio"
    },
    {
      "id": "workspace-1",
      "label": "Design Lab"
    },
    {
      "id": "workspace-2",
      "label": "Personal"
    }
  ]
}
`},"@/sample-data/previews/header-navigation.schema.json":{path:`header-navigation.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "items",
    "workspaces"
  ],
  "properties": {
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string"
          },
          "icon": {
            "type": "string"
          },
          "description": {
            "type": "string"
          },
          "value": {
            "type": "string"
          },
          "metricLabel": {
            "type": "string"
          },
          "href": {
            "type": "string"
          }
        }
      }
    },
    "workspaces": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string"
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/image-preview-upload.samples.json":{path:`image-preview-upload.samples.json`,content:`{
  "description": "Add an image to see a real local preview."
}
`},"@/sample-data/previews/image-preview-upload.schema.json":{path:`image-preview-upload.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "image-preview-upload",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "description"
  ],
  "properties": {
    "description": {
      "type": "string",
      "minLength": 1
    }
  }
}
`},"@/sample-data/previews/inline-alert.samples.json":{path:`inline-alert.samples.json`,content:`{
  "messages": [
    {
      "id": "success",
      "label": "Success",
      "title": "Changes saved.",
      "description": "New settings applied.",
      "tone": "success"
    },
    {
      "id": "error",
      "label": "Error",
      "title": "Could not save.",
      "description": "Check your network connection.",
      "tone": "error"
    },
    {
      "id": "warning",
      "label": "Warning",
      "title": "You are approaching your usage limit.",
      "description": "Preview the plan's usage.",
      "tone": "warning"
    },
    {
      "id": "info",
      "label": "Information",
      "title": "Discover new features.",
      "description": "Explore new features and leave feedback.",
      "tone": "info"
    }
  ]
}
`},"@/sample-data/previews/inline-alert.schema.json":{path:`inline-alert.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Inline alert example data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "messages"
  ],
  "properties": {
    "messages": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "title",
          "description",
          "tone"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string",
            "minLength": 1
          },
          "title": {
            "type": "string",
            "minLength": 1
          },
          "description": {
            "type": "string"
          },
          "tone": {
            "enum": [
              "success",
              "error",
              "warning",
              "info"
            ]
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/input-group-example.samples.json":{path:`input-group-example.samples.json`,content:`{
  "projects": [
    "Customer dashboard",
    "Brand guidelines",
    "Mobile app"
  ]
}
`},"@/sample-data/previews/input-group-example.schema.json":{path:`input-group-example.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "input-group-example preview samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "projects"
  ],
  "properties": {
    "projects": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
`},"@/sample-data/previews/invoice-history.samples.json":{path:`invoice-history.samples.json`,content:`{
  "invoices": [
    {
      "id": "INV-0104",
      "date": "2026-10-01",
      "description": "Pro monthly subscription",
      "amount": 29000,
      "currency": "KRW",
      "status": "paid"
    },
    {
      "id": "INV-0103",
      "date": "2026-09-01",
      "description": "Pro monthly subscription",
      "amount": 29000,
      "currency": "KRW",
      "status": "paid"
    },
    {
      "id": "INV-0102",
      "date": "2026-08-01",
      "description": "Pro monthly subscription",
      "amount": 29000,
      "currency": "KRW",
      "status": "pending"
    },
    {
      "id": "INV-0101",
      "date": "2026-07-01",
      "description": "Pro monthly subscription",
      "amount": 29000,
      "currency": "KRW",
      "status": "paid"
    }
  ]
}
`},"@/sample-data/previews/invoice-history.schema.json":{path:`invoice-history.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "invoices"
  ],
  "properties": {
    "invoices": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "date",
          "description",
          "amount",
          "currency",
          "status"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "date": {
            "type": "string",
            "minLength": 1,
            "pattern": "^\\\\d{4}-\\\\d{2}-\\\\d{2}$"
          },
          "description": {
            "type": "string",
            "minLength": 1
          },
          "amount": {
            "type": "number"
          },
          "currency": {
            "type": "string",
            "minLength": 1
          },
          "status": {
            "enum": [
              "paid",
              "pending",
              "void"
            ]
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "invoice-history"
}
`},"@/sample-data/previews/loading-and-error.samples.json":{path:`loading-and-error.samples.json`,content:`{
  "project": {
    "id": "brand-renewal",
    "name": "Brand refresh",
    "status": "In progress"
  }
}
`},"@/sample-data/previews/loading-and-error.schema.json":{path:`loading-and-error.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "loading-and-error",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "project"
  ],
  "properties": {
    "project": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "id",
        "name",
        "status"
      ],
      "properties": {
        "id": {
          "type": "string",
          "minLength": 1
        },
        "name": {
          "type": "string",
          "minLength": 1
        },
        "status": {
          "type": "string",
          "minLength": 1
        }
      }
    }
  }
}
`},"@/sample-data/previews/master-detail-layout.samples.json":{path:`master-detail-layout.samples.json`,content:`{
  "projects": [
    {
      "id": "dashboard",
      "name": "Customer dashboard",
      "team": "Design team",
      "dueDate": "2026-11-06",
      "description": "Share the customer dashboard's goals and schedule with your team.",
      "tasks": [
        "Research summary",
        "Screen design",
        "Prototype development"
      ],
      "activity": "Jiwoo Kim updated the project description."
    },
    {
      "id": "brand",
      "name": "Brand website",
      "team": "Design team",
      "dueDate": "2026-11-06",
      "description": "Share the brand website's goals and schedule with your team.",
      "tasks": [
        "Research summary",
        "Screen design",
        "Prototype development"
      ],
      "activity": "Jiwoo Kim updated the project description."
    },
    {
      "id": "mobile",
      "name": "Mobile app",
      "team": "Design team",
      "dueDate": "2026-11-06",
      "description": "Share the mobile app's goals and schedule with your team.",
      "tasks": [
        "Research summary",
        "Screen design",
        "Prototype development"
      ],
      "activity": "Jiwoo Kim updated the project description."
    }
  ]
}
`},"@/sample-data/previews/master-detail-layout.schema.json":{path:`master-detail-layout.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "projects"
  ],
  "properties": {
    "projects": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "team",
          "dueDate",
          "description",
          "tasks",
          "activity"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "name": {
            "type": "string",
            "minLength": 1
          },
          "team": {
            "type": "string",
            "minLength": 1
          },
          "dueDate": {
            "type": "string",
            "minLength": 1
          },
          "description": {
            "type": "string",
            "minLength": 1
          },
          "tasks": {
            "type": "array",
            "items": {
              "type": "string",
              "minLength": 1
            }
          },
          "activity": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "master-detail-layout"
}
`},"@/sample-data/previews/member-card.samples.json":{path:`member-card.samples.json`,content:`{
  "member": {
    "id": "jiwoo",
    "name": "Jiwoo Kim",
    "role": "Product designer",
    "team": "Design team",
    "status": "Seoul · Working",
    "bio": "Turning complex problems into comfortable experiences.",
    "initials": "Jiwoo"
  }
}
`},"@/sample-data/previews/member-card.schema.json":{path:`member-card.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "member"
  ],
  "properties": {
    "member": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "id",
        "name",
        "role",
        "team",
        "status",
        "bio",
        "initials"
      ],
      "properties": {
        "id": {
          "type": "string",
          "minLength": 1
        },
        "name": {
          "type": "string",
          "minLength": 1
        },
        "role": {
          "type": "string",
          "minLength": 1
        },
        "team": {
          "type": "string",
          "minLength": 1
        },
        "status": {
          "type": "string",
          "minLength": 1
        },
        "bio": {
          "type": "string",
          "minLength": 1
        },
        "initials": {
          "type": "string",
          "minLength": 1
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "member-card"
}
`},"@/sample-data/previews/metric-help.samples.json":{path:`metric-help.samples.json`,content:`{
  "metric": {
    "id": "mrr",
    "label": "Monthly recurring revenue",
    "valueText": "₩24,860,000",
    "trendText": "+18.6% vs. last month",
    "title": "Monthly recurring revenue · MRR",
    "description": "Monthly-equivalent revenue from active subscriptions. Annual subscriptions are divided by 12; one-time payments are excluded.",
    "formula": "Monthly subscriptions + annual subscriptions ÷ 12",
    "note": "Amounts on this screen are sample data."
  }
}
`},"@/sample-data/previews/metric-help.schema.json":{path:`metric-help.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "metric"
  ],
  "properties": {
    "metric": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "id",
        "label",
        "valueText",
        "trendText",
        "title",
        "description",
        "formula",
        "note"
      ],
      "properties": {
        "id": {
          "type": "string",
          "minLength": 1
        },
        "label": {
          "type": "string",
          "minLength": 1
        },
        "valueText": {
          "type": "string",
          "minLength": 1
        },
        "trendText": {
          "type": "string",
          "minLength": 1
        },
        "title": {
          "type": "string",
          "minLength": 1
        },
        "description": {
          "type": "string",
          "minLength": 1
        },
        "formula": {
          "type": "string",
          "minLength": 1
        },
        "note": {
          "type": "string",
          "minLength": 1
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "metric-help"
}
`},"@/sample-data/previews/mobile-drawer.samples.json":{path:`mobile-drawer.samples.json`,content:`{
  "goal": 100,
  "bars": [
    24,
    38,
    30,
    60,
    47,
    74,
    54,
    86,
    63,
    96,
    76,
    100
  ]
}
`},"@/sample-data/previews/mobile-drawer.schema.json":{path:`mobile-drawer.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "goal",
    "bars"
  ],
  "properties": {
    "goal": {
      "type": "integer",
      "minimum": 20,
      "maximum": 200,
      "multipleOf": 10
    },
    "bars": {
      "type": "array",
      "items": {
        "type": "number",
        "minimum": 0
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "mobile-drawer"
}
`},"@/sample-data/previews/multiple-accordion.samples.json":{path:`multiple-accordion.samples.json`,content:`{
  "items": [
    {
      "id": "demo",
      "question": "Does this demo connect to a real service?",
      "answer": "The default example uses browser memory. Connect your service handlers for real persistence and authorization."
    },
    {
      "id": "theme",
      "question": "Can I change the component theme?",
      "answer": "Compare colors and light/dark modes using the site's composition panel and theme controls. Supplied code follows your application's theme variables."
    },
    {
      "id": "source",
      "question": "Where can I find the example source?",
      "answer": "In the Code tab, review and save the selected screen, shared logic, frame, CSS, JSON, and schema together."
    }
  ]
}
`},"@/sample-data/previews/multiple-accordion.schema.json":{path:`multiple-accordion.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "items"
  ],
  "properties": {
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "question",
          "answer"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "question": {
            "type": "string",
            "minLength": 1
          },
          "answer": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "multiple-accordion"
}
`},"@/sample-data/previews/multiple-file-upload.samples.json":{path:`multiple-file-upload.samples.json`,content:`{
  "description": "Select or drop multiple files. Add up to five files."
}
`},"@/sample-data/previews/multiple-file-upload.schema.json":{path:`multiple-file-upload.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "multiple-file-upload",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "description"
  ],
  "properties": {
    "description": {
      "type": "string",
      "minLength": 1
    }
  }
}
`},"@/sample-data/previews/new-block-preview.samples.json":{path:`new-block-preview.samples.json`,content:`{
  "initialSettings": {
    "name": "Acme Studio",
    "slug": "acme-studio",
    "contactEmail": "hello@example.com",
    "locale": "ko",
    "timeZone": "Asia/Seoul",
    "emailNotifications": true,
    "weeklyDigest": false,
    "securityAlerts": true,
    "visibility": "private",
    "sessionMinutes": 60
  },
  "files": [
    {
      "id": "seed-0",
      "name": "Brand guidelines 1.txt",
      "size": 33,
      "type": "text/plain",
      "updatedAt": "2026-10-20T09:00:00Z"
    },
    {
      "id": "seed-1",
      "name": "Meeting notes 2.txt",
      "size": 33,
      "type": "text/plain",
      "updatedAt": "2026-10-21T09:00:00Z"
    },
    {
      "id": "seed-2",
      "name": "Project plan 3.txt",
      "size": 33,
      "type": "text/plain",
      "updatedAt": "2026-10-22T09:00:00Z"
    },
    {
      "id": "seed-3",
      "name": "Research notes 4.txt",
      "size": 33,
      "type": "text/plain",
      "updatedAt": "2026-10-23T09:00:00Z"
    },
    {
      "id": "seed-4",
      "name": "Brand guidelines 5.txt",
      "size": 33,
      "type": "text/plain",
      "updatedAt": "2026-10-24T09:00:00Z"
    },
    {
      "id": "seed-5",
      "name": "Meeting notes 6.txt",
      "size": 33,
      "type": "text/plain",
      "updatedAt": "2026-10-25T09:00:00Z"
    },
    {
      "id": "seed-6",
      "name": "Project plan 7.txt",
      "size": 33,
      "type": "text/plain",
      "updatedAt": "2026-10-26T09:00:00Z"
    },
    {
      "id": "seed-7",
      "name": "Research notes 8.txt",
      "size": 33,
      "type": "text/plain",
      "updatedAt": "2026-10-27T09:00:00Z"
    }
  ]
}
`},"@/sample-data/previews/new-block-preview.schema.json":{path:`new-block-preview.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "new-block-preview preview samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "initialSettings",
    "files"
  ],
  "properties": {
    "initialSettings": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "name",
        "slug",
        "contactEmail",
        "locale",
        "timeZone",
        "emailNotifications",
        "weeklyDigest",
        "securityAlerts",
        "visibility",
        "sessionMinutes"
      ],
      "properties": {
        "name": {
          "type": "string"
        },
        "slug": {
          "type": "string"
        },
        "contactEmail": {
          "type": "string"
        },
        "locale": {
          "type": "string"
        },
        "timeZone": {
          "type": "string"
        },
        "emailNotifications": {
          "type": "boolean"
        },
        "weeklyDigest": {
          "type": "boolean"
        },
        "securityAlerts": {
          "type": "boolean"
        },
        "visibility": {
          "type": "string"
        },
        "sessionMinutes": {
          "type": "integer"
        }
      }
    },
    "files": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "size",
          "type",
          "updatedAt"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "size": {
            "type": "integer"
          },
          "type": {
            "type": "string"
          },
          "updatedAt": {
            "type": "string"
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/notification-center.samples.json":{path:`notification-center.samples.json`,content:`{
  "notifications": [
    {
      "id": "invite",
      "title": "You received a project invitation.",
      "text": "Jiwoo Kim invited you to Brand refresh.",
      "time": "Just now"
    },
    {
      "id": "review",
      "title": "A review has arrived.",
      "text": "New feedback on the wireframe.",
      "time": "10 minutes ago"
    },
    {
      "id": "report",
      "title": "Your weekly report is ready.",
      "text": "Check your team's achievements this week.",
      "time": "1 hour ago"
    }
  ]
}
`},"@/sample-data/previews/notification-center.schema.json":{path:`notification-center.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "notification-center",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "notifications"
  ],
  "properties": {
    "notifications": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "title",
          "text",
          "time"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "title": {
            "type": "string",
            "minLength": 1
          },
          "text": {
            "type": "string",
            "minLength": 1
          },
          "time": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/notification-example.samples.json":{path:`notification-example.samples.json`,content:`{
  "saved": "Saved.",
  "failed": "Could not save. Please try again.",
  "saving": "Saving.",
  "deleted": "Sample item deleted.",
  "restored": "Sample item restored."
}
`},"@/sample-data/previews/notification-example.schema.json":{path:`notification-example.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "notification-example samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "saved",
    "failed",
    "saving",
    "deleted",
    "restored"
  ],
  "properties": {
    "saved": {
      "type": "string"
    },
    "failed": {
      "type": "string"
    },
    "saving": {
      "type": "string"
    },
    "deleted": {
      "type": "string"
    },
    "restored": {
      "type": "string"
    }
  }
}
`},"@/sample-data/previews/number-input-example.samples.json":{path:`number-input-example.samples.json`,content:`{
  "values": [
    {
      "value": 12,
      "label": "Quantity",
      "description": "An integer from 0 to 100. You can also use the Up and Down arrow keys."
    },
    {
      "value": 24860000,
      "label": "Budget amount",
      "description": "Displays KRW while passing an ungrouped numeric value for saving."
    },
    {
      "value": 1234.5,
      "label": "German number format",
      "description": "Example: 1.234,50 · Two decimal places, range 0–10,000."
    }
  ]
}
`},"@/sample-data/previews/number-input-example.schema.json":{path:`number-input-example.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "number-input-example samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "values"
  ],
  "properties": {
    "values": {
      "type": "array",
      "items": {
        "anyOf": [
          {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "value",
              "label",
              "description"
            ],
            "properties": {
              "value": {
                "type": "integer"
              },
              "label": {
                "type": "string"
              },
              "description": {
                "type": "string"
              }
            }
          },
          {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "value",
              "label",
              "description"
            ],
            "properties": {
              "value": {
                "type": "number"
              },
              "label": {
                "type": "string"
              },
              "description": {
                "type": "string"
              }
            }
          }
        ]
      }
    }
  }
}
`},"@/sample-data/previews/onboarding-demo.samples.json":{path:`onboarding-demo.samples.json`,content:`{
  "tasks": [
    {
      "id": "profile",
      "label": "Create profile",
      "duration": "1 minute"
    },
    {
      "id": "workspace",
      "label": "Create workspace",
      "duration": "2 minutes"
    },
    {
      "id": "team",
      "label": "Invite a teammate",
      "duration": "1 minute"
    },
    {
      "id": "project",
      "label": "Start your first project",
      "duration": "3 minutes"
    }
  ],
  "steps": [
    "Name",
    "Team type",
    "Confirm"
  ],
  "teamTypes": [
    {
      "value": "personal",
      "label": "Personal",
      "description": "A space for my ideas"
    },
    {
      "value": "team",
      "label": "Team",
      "description": "A project built together"
    },
    {
      "value": "enterprise",
      "label": "Enterprise",
      "description": "A space for cross-team collaboration"
    }
  ],
  "workspaces": [
    {
      "id": "acme",
      "name": "Acme Studio",
      "memberCount": 6
    },
    {
      "id": "design",
      "name": "Design Lab",
      "memberCount": 3
    },
    {
      "id": "personal",
      "name": "Personal",
      "memberCount": 1
    }
  ],
  "interests": [
    {
      "id": "design",
      "label": "Design"
    },
    {
      "id": "development",
      "label": "Development"
    },
    {
      "id": "product",
      "label": "Product planning"
    },
    {
      "id": "marketing",
      "label": "Marketing"
    },
    {
      "id": "data",
      "label": "Data"
    },
    {
      "id": "operations",
      "label": "Operations"
    }
  ],
  "initialValue": {
    "checkedTaskIds": [],
    "workspaceName": "",
    "teamType": "team",
    "workspaceId": "acme",
    "interestIds": []
  }
}
`},"@/sample-data/previews/onboarding-demo.schema.json":{path:`onboarding-demo.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "onboarding-demo portable workflow samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "tasks",
    "steps",
    "teamTypes",
    "workspaces",
    "interests",
    "initialValue"
  ],
  "properties": {
    "tasks": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "duration"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "duration": {
            "type": "string"
          }
        }
      }
    },
    "steps": {
      "type": "array",
      "items": {
        "type": "string"
      }
    },
    "teamTypes": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "value",
          "label",
          "description"
        ],
        "properties": {
          "value": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "description": {
            "type": "string"
          }
        }
      }
    },
    "workspaces": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "memberCount"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "memberCount": {
            "type": "integer"
          }
        }
      }
    },
    "interests": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "label": {
            "type": "string"
          }
        }
      }
    },
    "initialValue": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "checkedTaskIds",
        "workspaceName",
        "teamType",
        "workspaceId",
        "interestIds"
      ],
      "properties": {
        "checkedTaskIds": {
          "type": "array"
        },
        "workspaceName": {
          "type": "string"
        },
        "teamType": {
          "type": "string"
        },
        "workspaceId": {
          "type": "string"
        },
        "interestIds": {
          "type": "array"
        }
      }
    }
  }
}
`},"@/sample-data/previews/page-navigation.samples.json":{path:`page-navigation.samples.json`,content:`{
  "folders": [
    {
      "id": "workspace",
      "label": "Workspace"
    },
    {
      "id": "projects",
      "label": "Project",
      "parentId": "workspace"
    },
    {
      "id": "design",
      "label": "Design",
      "parentId": "projects"
    }
  ],
  "items": [
    {
      "id": "file-0",
      "label": "Brand guidelines",
      "folderId": "design"
    },
    {
      "id": "file-1",
      "label": "Website refresh",
      "folderId": "design"
    },
    {
      "id": "file-2",
      "label": "Customer interviews",
      "folderId": "design"
    },
    {
      "id": "file-3",
      "label": "Onboarding improvements",
      "folderId": "design"
    },
    {
      "id": "file-4",
      "label": "Design system",
      "folderId": "design"
    },
    {
      "id": "file-5",
      "label": "New campaign",
      "folderId": "projects"
    },
    {
      "id": "file-6",
      "label": "Mobile screen",
      "folderId": "projects"
    },
    {
      "id": "file-7",
      "label": "Quarterly retrospective",
      "folderId": "workspace"
    }
  ]
}
`},"@/sample-data/previews/page-navigation.schema.json":{path:`page-navigation.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "folders",
    "items"
  ],
  "properties": {
    "folders": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string"
          },
          "parentId": {
            "type": "string"
          }
        }
      }
    },
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "folderId"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string"
          },
          "folderId": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/payment-history.samples.json":{path:`payment-history.samples.json`,content:`{
  "rows": [
    {
      "id": "INV-0107",
      "invoiceId": "INV-0107",
      "date": "2026-10-21",
      "amount": 89000,
      "status": "Completed",
      "currency": "KRW"
    },
    {
      "id": "INV-0106",
      "invoiceId": "INV-0106",
      "date": "2026-10-14",
      "amount": 49000,
      "status": "Completed",
      "currency": "KRW"
    },
    {
      "id": "INV-0105",
      "invoiceId": "INV-0105",
      "date": "2026-10-07",
      "amount": 89000,
      "status": "Pending",
      "currency": "KRW"
    },
    {
      "id": "INV-0104",
      "invoiceId": "INV-0104",
      "date": "2026-09-30",
      "amount": 29000,
      "status": "Completed",
      "currency": "KRW"
    },
    {
      "id": "INV-0103",
      "invoiceId": "INV-0103",
      "date": "2026-09-23",
      "amount": 49000,
      "status": "Completed",
      "currency": "KRW"
    },
    {
      "id": "INV-0102",
      "invoiceId": "INV-0102",
      "date": "2026-09-16",
      "amount": 89000,
      "status": "Pending",
      "currency": "KRW"
    }
  ]
}
`},"@/sample-data/previews/payment-history.schema.json":{path:`payment-history.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "tables 1",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "rows"
  ],
  "properties": {
    "rows": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "invoiceId",
          "date",
          "amount",
          "status",
          "currency"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "invoiceId": {
            "type": "string"
          },
          "date": {
            "type": "string",
            "pattern": "^\\\\d{4}-\\\\d{2}-\\\\d{2}$"
          },
          "amount": {
            "type": "number"
          },
          "status": {
            "type": "string"
          },
          "currency": {
            "type": "string",
            "pattern": "^[A-Z]{3}$"
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/payment-methods.samples.json":{path:`payment-methods.samples.json`,content:`{
  "methods": [
    {
      "id": "card-1",
      "brand": "Visa",
      "last4": "4242"
    },
    {
      "id": "card-2",
      "brand": "Mastercard",
      "last4": "1881"
    }
  ],
  "defaultMethodId": "card-1"
}
`},"@/sample-data/previews/payment-methods.schema.json":{path:`payment-methods.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "methods",
    "defaultMethodId"
  ],
  "properties": {
    "methods": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "brand",
          "last4"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "brand": {
            "type": "string",
            "minLength": 1
          },
          "last4": {
            "type": "string",
            "minLength": 1,
            "pattern": "^\\\\d{4}$"
          }
        }
      }
    },
    "defaultMethodId": {
      "type": "string",
      "minLength": 1
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "payment-methods"
}
`},"@/sample-data/previews/plan-comparison.samples.json":{path:`plan-comparison.samples.json`,content:`{
  "plans": [
    {
      "id": "free",
      "name": "Free",
      "monthlyPrice": 0,
      "annualMonthlyPrice": 0,
      "currency": "KRW",
      "features": [
        "3 personal projects",
        "1 member",
        "Core features"
      ]
    },
    {
      "id": "pro",
      "name": "Pro",
      "monthlyPrice": 29000,
      "annualMonthlyPrice": 23200,
      "currency": "KRW",
      "features": [
        "100 projects",
        "10 members",
        "Advanced analytics"
      ],
      "recommended": true
    },
    {
      "id": "business",
      "name": "Business",
      "monthlyPrice": 79000,
      "annualMonthlyPrice": 63200,
      "currency": "KRW",
      "features": [
        "Unlimited projects",
        "30 members",
        "Team management and permissions"
      ]
    }
  ]
}
`},"@/sample-data/previews/plan-comparison.schema.json":{path:`plan-comparison.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "plans"
  ],
  "properties": {
    "plans": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "monthlyPrice",
          "annualMonthlyPrice",
          "currency",
          "features"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "name": {
            "type": "string",
            "minLength": 1
          },
          "monthlyPrice": {
            "type": "number",
            "minimum": 0
          },
          "annualMonthlyPrice": {
            "type": "number",
            "minimum": 0
          },
          "currency": {
            "type": "string",
            "minLength": 1
          },
          "features": {
            "type": "array",
            "items": {
              "type": "string",
              "minLength": 1
            }
          },
          "recommended": {
            "type": "boolean"
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "plan-comparison"
}
`},"@/sample-data/previews/project-manager.samples.json":{path:`project-manager.samples.json`,content:`{
  "owners": [
    "Jiwoo Kim",
    "Harin Seo",
    "Yujin Min"
  ],
  "initialItems": [
    {
      "id": 1,
      "name": "Customer dashboard",
      "owner": "Jiwoo Kim",
      "status": "In progress",
      "email": "team1@example.com",
      "note": "Work that makes the team's daily experience more comfortable."
    },
    {
      "id": 2,
      "name": "Brand website",
      "owner": "Harin Seo",
      "status": "In review",
      "email": "team2@example.com",
      "note": "Work that makes the team's daily experience more comfortable."
    },
    {
      "id": 3,
      "name": "Mobile app",
      "owner": "Yujin Min",
      "status": "Completed",
      "email": "team3@example.com",
      "note": "Work that makes the team's daily experience more comfortable."
    },
    {
      "id": 4,
      "name": "Design system",
      "owner": "Jiwoo Kim",
      "status": "In progress",
      "email": "team4@example.com",
      "note": "Work that makes the team's daily experience more comfortable."
    },
    {
      "id": 5,
      "name": "Billing page",
      "owner": "Harin Seo",
      "status": "In review",
      "email": "team5@example.com",
      "note": "Work that makes the team's daily experience more comfortable."
    },
    {
      "id": 6,
      "name": "User research",
      "owner": "Yujin Min",
      "status": "Completed",
      "email": "team6@example.com",
      "note": "Work that makes the team's daily experience more comfortable."
    },
    {
      "id": 7,
      "name": "Team workspace",
      "owner": "Jiwoo Kim",
      "status": "In progress",
      "email": "team7@example.com",
      "note": "Work that makes the team's daily experience more comfortable."
    },
    {
      "id": 8,
      "name": "Onboarding improvements",
      "owner": "Harin Seo",
      "status": "In review",
      "email": "team8@example.com",
      "note": "Work that makes the team's daily experience more comfortable."
    },
    {
      "id": 9,
      "name": "Data report",
      "owner": "Yujin Min",
      "status": "Completed",
      "email": "team9@example.com",
      "note": "Work that makes the team's daily experience more comfortable."
    },
    {
      "id": 10,
      "name": "Notification center",
      "owner": "Jiwoo Kim",
      "status": "In progress",
      "email": "team10@example.com",
      "note": "Work that makes the team's daily experience more comfortable."
    },
    {
      "id": 11,
      "name": "Help page",
      "owner": "Harin Seo",
      "status": "In review",
      "email": "team11@example.com",
      "note": "Work that makes the team's daily experience more comfortable."
    },
    {
      "id": 12,
      "name": "An integrated project to improve multilingual customer experience and accessibility",
      "owner": "Yujin Min",
      "status": "Completed",
      "email": "team12@example.com",
      "note": "Work that makes the team's daily experience more comfortable."
    },
    {
      "id": 13,
      "name": "Partner portal",
      "owner": "Jiwoo Kim",
      "status": "In progress",
      "email": "team13@example.com",
      "note": "Work that makes the team's daily experience more comfortable."
    },
    {
      "id": 14,
      "name": "Quarterly product roadmap",
      "owner": "Harin Seo",
      "status": "In review",
      "email": "team14@example.com",
      "note": "Work that makes the team's daily experience more comfortable."
    }
  ]
}
`},"@/sample-data/previews/project-manager.schema.json":{path:`project-manager.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "project-manager",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "owners",
    "initialItems"
  ],
  "properties": {
    "owners": {
      "type": "array",
      "items": {
        "type": "string"
      }
    },
    "initialItems": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "owner",
          "status",
          "email",
          "note"
        ],
        "properties": {
          "id": {
            "type": "integer"
          },
          "name": {
            "type": "string"
          },
          "owner": {
            "type": "string"
          },
          "status": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "note": {
            "type": "string"
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/project-tabs.samples.json":{path:`project-tabs.samples.json`,content:`{
  "tabs": [
    {
      "id": "overview",
      "label": "Overview",
      "title": "Brand refresh",
      "description": "We are shaping the new brand together.",
      "metric": {
        "label": "Completed tasks",
        "value": "12 / 18"
      }
    },
    {
      "id": "activity",
      "label": "Activity",
      "title": "Recent activity",
      "entries": [
        {
          "id": "activity-0",
          "label": "Jiwoo Kim uploaded a draft."
        },
        {
          "id": "activity-1",
          "label": "Harin Seo completed a task."
        },
        {
          "id": "activity-2",
          "label": "Yujin Min left feedback."
        }
      ]
    },
    {
      "id": "files",
      "label": "File",
      "title": "Project files",
      "entries": [
        {
          "id": "file-0",
          "label": "brand-guide.pdf",
          "meta": "Recently updated"
        },
        {
          "id": "file-1",
          "label": "wireframe.fig",
          "meta": "Recently updated"
        },
        {
          "id": "file-2",
          "label": "meeting-notes.md",
          "meta": "Recently updated"
        }
      ]
    }
  ]
}
`},"@/sample-data/previews/project-tabs.schema.json":{path:`project-tabs.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "tabs"
  ],
  "properties": {
    "tabs": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "title"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string"
          },
          "title": {
            "type": "string"
          },
          "description": {
            "type": "string"
          },
          "metric": {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "label",
              "value"
            ],
            "properties": {
              "label": {
                "type": "string"
              },
              "value": {
                "type": "string"
              }
            }
          },
          "entries": {
            "type": "array",
            "items": {
              "type": "object",
              "additionalProperties": false,
              "required": [
                "id",
                "label"
              ],
              "properties": {
                "id": {
                  "type": "string",
                  "minLength": 1
                },
                "label": {
                  "type": "string"
                },
                "meta": {
                  "type": "string"
                }
              }
            }
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/projects-table.samples.json":{path:`projects-table.samples.json`,content:`{
  "rows": [
    {
      "id": "project-0",
      "name": "Brand refresh",
      "owner": "Jiwoo Kim",
      "category": "Design",
      "status": "In progress"
    },
    {
      "id": "project-1",
      "name": "Website v2",
      "owner": "Harin Seo",
      "category": "Development",
      "status": "In progress"
    },
    {
      "id": "project-2",
      "name": "Customer interviews",
      "owner": "Yujin Min",
      "category": "Research",
      "status": "Completed"
    },
    {
      "id": "project-3",
      "name": "Onboarding improvements",
      "owner": "Seojun Park",
      "category": "Product",
      "status": "Pending"
    },
    {
      "id": "project-4",
      "name": "Mobile prototype",
      "owner": "Arin Choi",
      "category": "Design",
      "status": "In progress"
    },
    {
      "id": "project-5",
      "name": "Q3 review",
      "owner": "Sua Jung",
      "category": "Operations",
      "status": "Completed"
    }
  ]
}
`},"@/sample-data/previews/projects-table.schema.json":{path:`projects-table.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "tables 2",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "rows"
  ],
  "properties": {
    "rows": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "owner",
          "category",
          "status"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "owner": {
            "type": "string"
          },
          "category": {
            "type": "string"
          },
          "status": {
            "type": "string"
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/query-records.samples.json":JSON.parse(`{"path":"query-records.samples.json","content":"{\\n  \\"records\\": [\\n    {\\n      \\"id\\": \\"1\\",\\n      \\"code\\": \\"PRJ-0001\\",\\n      \\"name\\": \\"Customer dashboard 1\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 110000,\\n      \\"createdAt\\": \\"2026-10-01\\",\\n      \\"dueDate\\": \\"2026-10-01\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": true\\n    },\\n    {\\n      \\"id\\": \\"2\\",\\n      \\"code\\": \\"PRJ-0002\\",\\n      \\"name\\": \\"Brand refresh 2\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 220000,\\n      \\"createdAt\\": \\"2026-10-02\\",\\n      \\"dueDate\\": \\"2026-11-02\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"3\\",\\n      \\"code\\": \\"PRJ-0003\\",\\n      \\"name\\": \\"Mobile onboarding 3\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 330000,\\n      \\"createdAt\\": \\"2026-10-03\\",\\n      \\"dueDate\\": \\"2026-11-03\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"4\\",\\n      \\"code\\": \\"PRJ-0004\\",\\n      \\"name\\": \\"Partner operations portal 4\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 440000,\\n      \\"createdAt\\": \\"2026-10-04\\",\\n      \\"dueDate\\": \\"2026-11-04\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"5\\",\\n      \\"code\\": \\"PRJ-0005\\",\\n      \\"name\\": \\"Customer dashboard 5\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 550000,\\n      \\"createdAt\\": \\"2026-10-05\\",\\n      \\"dueDate\\": \\"2026-11-05\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"6\\",\\n      \\"code\\": \\"PRJ-0006\\",\\n      \\"name\\": \\"Brand refresh 6\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 660000,\\n      \\"createdAt\\": \\"2026-10-06\\",\\n      \\"dueDate\\": \\"2026-10-06\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"7\\",\\n      \\"code\\": \\"PRJ-0007\\",\\n      \\"name\\": \\"Mobile onboarding 7\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 770000,\\n      \\"createdAt\\": \\"2026-10-07\\",\\n      \\"dueDate\\": \\"2026-11-07\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"8\\",\\n      \\"code\\": \\"PRJ-0008\\",\\n      \\"name\\": \\"Partner operations portal 8\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 880000,\\n      \\"createdAt\\": \\"2026-10-08\\",\\n      \\"dueDate\\": \\"2026-11-08\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"9\\",\\n      \\"code\\": \\"PRJ-0009\\",\\n      \\"name\\": \\"Customer dashboard 9\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 990000,\\n      \\"createdAt\\": \\"2026-10-09\\",\\n      \\"dueDate\\": \\"2026-11-09\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"10\\",\\n      \\"code\\": \\"PRJ-0010\\",\\n      \\"name\\": \\"Brand refresh 10\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 1100000,\\n      \\"createdAt\\": \\"2026-10-10\\",\\n      \\"dueDate\\": \\"2026-11-10\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"11\\",\\n      \\"code\\": \\"PRJ-0011\\",\\n      \\"name\\": \\"Mobile onboarding 11\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 1210000,\\n      \\"createdAt\\": \\"2026-10-11\\",\\n      \\"dueDate\\": \\"2026-10-11\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"12\\",\\n      \\"code\\": \\"PRJ-0012\\",\\n      \\"name\\": \\"Partner operations portal 12\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 1320000,\\n      \\"createdAt\\": \\"2026-10-12\\",\\n      \\"dueDate\\": \\"2026-11-12\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": true\\n    },\\n    {\\n      \\"id\\": \\"13\\",\\n      \\"code\\": \\"PRJ-0013\\",\\n      \\"name\\": \\"Customer dashboard 13\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 1430000,\\n      \\"createdAt\\": \\"2026-10-13\\",\\n      \\"dueDate\\": \\"2026-11-13\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"14\\",\\n      \\"code\\": \\"PRJ-0014\\",\\n      \\"name\\": \\"Brand refresh 14\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 1540000,\\n      \\"createdAt\\": \\"2026-10-14\\",\\n      \\"dueDate\\": \\"2026-11-14\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"15\\",\\n      \\"code\\": \\"PRJ-0015\\",\\n      \\"name\\": \\"Mobile onboarding 15\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 1650000,\\n      \\"createdAt\\": \\"2026-10-15\\",\\n      \\"dueDate\\": \\"2026-11-15\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"16\\",\\n      \\"code\\": \\"PRJ-0016\\",\\n      \\"name\\": \\"Partner operations portal 16\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 1760000,\\n      \\"createdAt\\": \\"2026-10-16\\",\\n      \\"dueDate\\": \\"2026-10-16\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"17\\",\\n      \\"code\\": \\"PRJ-0017\\",\\n      \\"name\\": \\"Customer dashboard 17\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 1870000,\\n      \\"createdAt\\": \\"2026-10-17\\",\\n      \\"dueDate\\": \\"2026-11-17\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"18\\",\\n      \\"code\\": \\"PRJ-0018\\",\\n      \\"name\\": \\"Brand refresh 18\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 1980000,\\n      \\"createdAt\\": \\"2026-10-18\\",\\n      \\"dueDate\\": \\"2026-11-18\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"19\\",\\n      \\"code\\": \\"PRJ-0019\\",\\n      \\"name\\": \\"Mobile onboarding 19\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 2090000,\\n      \\"createdAt\\": \\"2026-10-19\\",\\n      \\"dueDate\\": \\"2026-11-19\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"20\\",\\n      \\"code\\": \\"PRJ-0020\\",\\n      \\"name\\": \\"Partner operations portal 20\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 2200000,\\n      \\"createdAt\\": \\"2026-10-20\\",\\n      \\"dueDate\\": \\"2026-11-20\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"21\\",\\n      \\"code\\": \\"PRJ-0021\\",\\n      \\"name\\": \\"Customer dashboard 21\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 2310000,\\n      \\"createdAt\\": \\"2026-10-21\\",\\n      \\"dueDate\\": \\"2026-10-21\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"22\\",\\n      \\"code\\": \\"PRJ-0022\\",\\n      \\"name\\": \\"Brand refresh 22\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 2420000,\\n      \\"createdAt\\": \\"2026-10-22\\",\\n      \\"dueDate\\": \\"2026-11-22\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"23\\",\\n      \\"code\\": \\"PRJ-0023\\",\\n      \\"name\\": \\"Mobile onboarding 23\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 2530000,\\n      \\"createdAt\\": \\"2026-10-23\\",\\n      \\"dueDate\\": \\"2026-11-23\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": true\\n    },\\n    {\\n      \\"id\\": \\"24\\",\\n      \\"code\\": \\"PRJ-0024\\",\\n      \\"name\\": \\"Partner operations portal 24\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 2640000,\\n      \\"createdAt\\": \\"2026-10-24\\",\\n      \\"dueDate\\": \\"2026-11-24\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"25\\",\\n      \\"code\\": \\"PRJ-0025\\",\\n      \\"name\\": \\"Customer dashboard 25\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 2750000,\\n      \\"createdAt\\": \\"2026-10-25\\",\\n      \\"dueDate\\": \\"2026-11-25\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"26\\",\\n      \\"code\\": \\"PRJ-0026\\",\\n      \\"name\\": \\"Brand refresh 26\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 2860000,\\n      \\"createdAt\\": \\"2026-10-26\\",\\n      \\"dueDate\\": \\"2026-10-01\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"27\\",\\n      \\"code\\": \\"PRJ-0027\\",\\n      \\"name\\": \\"Mobile onboarding 27\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 2970000,\\n      \\"createdAt\\": \\"2026-10-01\\",\\n      \\"dueDate\\": \\"2026-11-02\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"28\\",\\n      \\"code\\": \\"PRJ-0028\\",\\n      \\"name\\": \\"Partner operations portal 28\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 3080000,\\n      \\"createdAt\\": \\"2026-10-02\\",\\n      \\"dueDate\\": \\"2026-11-03\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"29\\",\\n      \\"code\\": \\"PRJ-0029\\",\\n      \\"name\\": \\"Customer dashboard 29\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 3190000,\\n      \\"createdAt\\": \\"2026-10-03\\",\\n      \\"dueDate\\": \\"2026-11-04\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"30\\",\\n      \\"code\\": \\"PRJ-0030\\",\\n      \\"name\\": \\"Brand refresh 30\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 3300000,\\n      \\"createdAt\\": \\"2026-10-04\\",\\n      \\"dueDate\\": \\"2026-11-05\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"31\\",\\n      \\"code\\": \\"PRJ-0031\\",\\n      \\"name\\": \\"Mobile onboarding 31\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 3410000,\\n      \\"createdAt\\": \\"2026-10-05\\",\\n      \\"dueDate\\": \\"2026-10-06\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"32\\",\\n      \\"code\\": \\"PRJ-0032\\",\\n      \\"name\\": \\"Partner operations portal 32\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 3520000,\\n      \\"createdAt\\": \\"2026-10-06\\",\\n      \\"dueDate\\": \\"2026-11-07\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"33\\",\\n      \\"code\\": \\"PRJ-0033\\",\\n      \\"name\\": \\"Customer dashboard 33\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 3630000,\\n      \\"createdAt\\": \\"2026-10-07\\",\\n      \\"dueDate\\": \\"2026-11-08\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"34\\",\\n      \\"code\\": \\"PRJ-0034\\",\\n      \\"name\\": \\"Brand refresh 34\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 3740000,\\n      \\"createdAt\\": \\"2026-10-08\\",\\n      \\"dueDate\\": \\"2026-11-09\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": true\\n    },\\n    {\\n      \\"id\\": \\"35\\",\\n      \\"code\\": \\"PRJ-0035\\",\\n      \\"name\\": \\"Mobile onboarding 35\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 3850000,\\n      \\"createdAt\\": \\"2026-10-09\\",\\n      \\"dueDate\\": \\"2026-11-10\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"36\\",\\n      \\"code\\": \\"PRJ-0036\\",\\n      \\"name\\": \\"Partner operations portal 36\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 3960000,\\n      \\"createdAt\\": \\"2026-10-10\\",\\n      \\"dueDate\\": \\"2026-10-11\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"37\\",\\n      \\"code\\": \\"PRJ-0037\\",\\n      \\"name\\": \\"Customer dashboard 37\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 4070000,\\n      \\"createdAt\\": \\"2026-10-11\\",\\n      \\"dueDate\\": \\"2026-11-12\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"38\\",\\n      \\"code\\": \\"PRJ-0038\\",\\n      \\"name\\": \\"Brand refresh 38\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 4180000,\\n      \\"createdAt\\": \\"2026-10-12\\",\\n      \\"dueDate\\": \\"2026-11-13\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"39\\",\\n      \\"code\\": \\"PRJ-0039\\",\\n      \\"name\\": \\"Mobile onboarding 39\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 4290000,\\n      \\"createdAt\\": \\"2026-10-13\\",\\n      \\"dueDate\\": \\"2026-11-14\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"40\\",\\n      \\"code\\": \\"PRJ-0040\\",\\n      \\"name\\": \\"Partner operations portal 40\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 4400000,\\n      \\"createdAt\\": \\"2026-10-14\\",\\n      \\"dueDate\\": \\"2026-11-15\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"41\\",\\n      \\"code\\": \\"PRJ-0041\\",\\n      \\"name\\": \\"Customer dashboard 41\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 4510000,\\n      \\"createdAt\\": \\"2026-10-15\\",\\n      \\"dueDate\\": \\"2026-10-16\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"42\\",\\n      \\"code\\": \\"PRJ-0042\\",\\n      \\"name\\": \\"Brand refresh 42\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 4620000,\\n      \\"createdAt\\": \\"2026-10-16\\",\\n      \\"dueDate\\": \\"2026-11-17\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"43\\",\\n      \\"code\\": \\"PRJ-0043\\",\\n      \\"name\\": \\"Mobile onboarding 43\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 4730000,\\n      \\"createdAt\\": \\"2026-10-17\\",\\n      \\"dueDate\\": \\"2026-11-18\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"44\\",\\n      \\"code\\": \\"PRJ-0044\\",\\n      \\"name\\": \\"Partner operations portal 44\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 4840000,\\n      \\"createdAt\\": \\"2026-10-18\\",\\n      \\"dueDate\\": \\"2026-11-19\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"45\\",\\n      \\"code\\": \\"PRJ-0045\\",\\n      \\"name\\": \\"Customer dashboard 45\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 4950000,\\n      \\"createdAt\\": \\"2026-10-19\\",\\n      \\"dueDate\\": \\"2026-11-20\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": true\\n    },\\n    {\\n      \\"id\\": \\"46\\",\\n      \\"code\\": \\"PRJ-0046\\",\\n      \\"name\\": \\"Brand refresh 46\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 5060000,\\n      \\"createdAt\\": \\"2026-10-20\\",\\n      \\"dueDate\\": \\"2026-10-21\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"47\\",\\n      \\"code\\": \\"PRJ-0047\\",\\n      \\"name\\": \\"Mobile onboarding 47\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 5170000,\\n      \\"createdAt\\": \\"2026-10-21\\",\\n      \\"dueDate\\": \\"2026-11-22\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"48\\",\\n      \\"code\\": \\"PRJ-0048\\",\\n      \\"name\\": \\"Partner operations portal 48\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 5280000,\\n      \\"createdAt\\": \\"2026-10-22\\",\\n      \\"dueDate\\": \\"2026-11-23\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"49\\",\\n      \\"code\\": \\"PRJ-0049\\",\\n      \\"name\\": \\"Customer dashboard 49\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 5390000,\\n      \\"createdAt\\": \\"2026-10-23\\",\\n      \\"dueDate\\": \\"2026-11-24\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"50\\",\\n      \\"code\\": \\"PRJ-0050\\",\\n      \\"name\\": \\"Brand refresh 50\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 5500000,\\n      \\"createdAt\\": \\"2026-10-24\\",\\n      \\"dueDate\\": \\"2026-11-25\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"51\\",\\n      \\"code\\": \\"PRJ-0051\\",\\n      \\"name\\": \\"Mobile onboarding 51\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 5610000,\\n      \\"createdAt\\": \\"2026-10-25\\",\\n      \\"dueDate\\": \\"2026-10-01\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"52\\",\\n      \\"code\\": \\"PRJ-0052\\",\\n      \\"name\\": \\"Partner operations portal 52\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 5720000,\\n      \\"createdAt\\": \\"2026-10-26\\",\\n      \\"dueDate\\": \\"2026-11-02\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"53\\",\\n      \\"code\\": \\"PRJ-0053\\",\\n      \\"name\\": \\"Customer dashboard 53\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 5830000,\\n      \\"createdAt\\": \\"2026-10-01\\",\\n      \\"dueDate\\": \\"2026-11-03\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"54\\",\\n      \\"code\\": \\"PRJ-0054\\",\\n      \\"name\\": \\"Brand refresh 54\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 5940000,\\n      \\"createdAt\\": \\"2026-10-02\\",\\n      \\"dueDate\\": \\"2026-11-04\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"55\\",\\n      \\"code\\": \\"PRJ-0055\\",\\n      \\"name\\": \\"Mobile onboarding 55\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 6050000,\\n      \\"createdAt\\": \\"2026-10-03\\",\\n      \\"dueDate\\": \\"2026-11-05\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"56\\",\\n      \\"code\\": \\"PRJ-0056\\",\\n      \\"name\\": \\"Partner operations portal 56\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 6160000,\\n      \\"createdAt\\": \\"2026-10-04\\",\\n      \\"dueDate\\": \\"2026-10-06\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": true\\n    },\\n    {\\n      \\"id\\": \\"57\\",\\n      \\"code\\": \\"PRJ-0057\\",\\n      \\"name\\": \\"Customer dashboard 57\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 6270000,\\n      \\"createdAt\\": \\"2026-10-05\\",\\n      \\"dueDate\\": \\"2026-11-07\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"58\\",\\n      \\"code\\": \\"PRJ-0058\\",\\n      \\"name\\": \\"Brand refresh 58\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 6380000,\\n      \\"createdAt\\": \\"2026-10-06\\",\\n      \\"dueDate\\": \\"2026-11-08\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"59\\",\\n      \\"code\\": \\"PRJ-0059\\",\\n      \\"name\\": \\"Mobile onboarding 59\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 6490000,\\n      \\"createdAt\\": \\"2026-10-07\\",\\n      \\"dueDate\\": \\"2026-11-09\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"60\\",\\n      \\"code\\": \\"PRJ-0060\\",\\n      \\"name\\": \\"Partner operations portal 60\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 6600000,\\n      \\"createdAt\\": \\"2026-10-08\\",\\n      \\"dueDate\\": \\"2026-11-10\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"61\\",\\n      \\"code\\": \\"PRJ-0061\\",\\n      \\"name\\": \\"Customer dashboard 61\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 6710000,\\n      \\"createdAt\\": \\"2026-10-09\\",\\n      \\"dueDate\\": \\"2026-10-11\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"62\\",\\n      \\"code\\": \\"PRJ-0062\\",\\n      \\"name\\": \\"Brand refresh 62\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"Harin Seo\\",\\n      \\"department\\": \\"Development\\",\\n      \\"status\\": \\"In review\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 6820000,\\n      \\"createdAt\\": \\"2026-10-10\\",\\n      \\"dueDate\\": \\"2026-11-12\\",\\n      \\"channel\\": \\"Partner\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"63\\",\\n      \\"code\\": \\"PRJ-0063\\",\\n      \\"name\\": \\"Mobile onboarding 63\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"Yujin Min\\",\\n      \\"department\\": \\"Planning\\",\\n      \\"status\\": \\"Completed\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 6930000,\\n      \\"createdAt\\": \\"2026-10-11\\",\\n      \\"dueDate\\": \\"2026-11-13\\",\\n      \\"channel\\": \\"Directly\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"64\\",\\n      \\"code\\": \\"PRJ-0064\\",\\n      \\"name\\": \\"Partner operations portal 64\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"Jiwoo Kim\\",\\n      \\"department\\": \\"Design\\",\\n      \\"status\\": \\"In progress\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 7040000,\\n      \\"createdAt\\": \\"2026-10-12\\",\\n      \\"dueDate\\": \\"2026-11-14\\",\\n      \\"channel\\": \\"Web\\",\\n      \\"archived\\": false\\n    }\\n  ],\\n  \\"options\\": {\\n    \\"names\\": [\\n      \\"Customer dashboard\\",\\n      \\"Brand refresh\\",\\n      \\"Mobile onboarding\\",\\n      \\"Partner operations portal\\"\\n    ],\\n    \\"customers\\": [\\n      \\"Acme Studio\\",\\n      \\"Nova Lab\\",\\n      \\"Mono Works\\"\\n    ],\\n    \\"owners\\": [\\n      \\"Jiwoo Kim\\",\\n      \\"Harin Seo\\",\\n      \\"Yujin Min\\"\\n    ],\\n    \\"departments\\": [\\n      \\"Design\\",\\n      \\"Development\\",\\n      \\"Planning\\"\\n    ],\\n    \\"statuses\\": [\\n      \\"In progress\\",\\n      \\"In review\\",\\n      \\"Completed\\"\\n    ],\\n    \\"channels\\": [\\n      \\"Web\\",\\n      \\"Partner\\",\\n      \\"Directly\\"\\n    ]\\n  }\\n}\\n"}`),"@/sample-data/previews/query-records.schema.json":{path:`query-records.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "query record samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "records",
    "options"
  ],
  "properties": {
    "records": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "code",
          "name",
          "customer",
          "owner",
          "department",
          "status",
          "priority",
          "amount",
          "createdAt",
          "dueDate",
          "channel",
          "archived"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "code": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "customer": {
            "type": "string"
          },
          "owner": {
            "type": "string"
          },
          "department": {
            "type": "string"
          },
          "status": {
            "type": "string"
          },
          "priority": {
            "type": "string"
          },
          "amount": {
            "type": "integer"
          },
          "createdAt": {
            "type": "string"
          },
          "dueDate": {
            "type": "string"
          },
          "channel": {
            "type": "string"
          },
          "archived": {
            "type": "boolean"
          }
        }
      }
    },
    "options": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "names",
        "customers",
        "owners",
        "departments",
        "statuses",
        "channels"
      ],
      "properties": {
        "names": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "customers": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "owners": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "departments": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "statuses": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "channels": {
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/quick-settings.samples.json":{path:`quick-settings.samples.json`,content:`{
  "settings": {
    "density": "comfortable",
    "charts": true
  },
  "rows": [
    {
      "id": "report",
      "label": "Monthly report"
    },
    {
      "id": "activity",
      "label": "Customer activity"
    },
    {
      "id": "projects",
      "label": "Team project"
    }
  ],
  "bars": [
    30,
    55,
    40,
    75,
    60,
    90,
    72
  ]
}
`},"@/sample-data/previews/quick-settings.schema.json":{path:`quick-settings.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "settings",
    "rows",
    "bars"
  ],
  "properties": {
    "settings": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "density",
        "charts"
      ],
      "properties": {
        "density": {
          "enum": [
            "comfortable",
            "compact"
          ]
        },
        "charts": {
          "type": "boolean"
        }
      }
    },
    "rows": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    },
    "bars": {
      "type": "array",
      "items": {
        "type": "number",
        "minimum": 0
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "quick-settings"
}
`},"@/sample-data/previews/search-select-example.samples.json":{path:`search-select-example.samples.json`,content:`{
  "options": [
    {
      "value": "jiwoo",
      "label": "Jiwoo Kim",
      "disabled": false
    },
    {
      "value": "harin",
      "label": "Harin Seo",
      "disabled": false
    },
    {
      "value": "minseo",
      "label": "Minseo Lee",
      "disabled": false
    },
    {
      "value": "inactive",
      "label": "Disabled owner",
      "disabled": true
    }
  ]
}
`},"@/sample-data/previews/search-select-example.schema.json":{path:`search-select-example.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "search-select-example samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "options"
  ],
  "properties": {
    "options": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "value",
          "label",
          "disabled"
        ],
        "properties": {
          "value": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "disabled": {
            "type": "boolean"
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/selection-demo.samples.json":{path:`selection-demo.samples.json`,content:`{
  "projects": [
    {
      "id": "website",
      "name": "Website refresh",
      "detail": "Design team"
    },
    {
      "id": "dashboard",
      "name": "Customer dashboard",
      "detail": "Product team"
    },
    {
      "id": "mobile",
      "name": "Mobile app",
      "detail": "Development team"
    },
    {
      "id": "brand",
      "name": "Brand guidelines",
      "detail": "Design team"
    },
    {
      "id": "research",
      "name": "User research",
      "detail": "Product team"
    }
  ]
}
`},"@/sample-data/previews/selection-demo.schema.json":{path:`selection-demo.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "selection-demo preview samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "projects"
  ],
  "properties": {
    "projects": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "detail"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "detail": {
            "type": "string"
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/settings-accordion.samples.json":{path:`settings-accordion.samples.json`,content:`{
  "settings": {
    "workspaceName": "Studio Acme",
    "email": true,
    "report": false
  }
}
`},"@/sample-data/previews/settings-accordion.schema.json":{path:`settings-accordion.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "settings"
  ],
  "properties": {
    "settings": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "workspaceName",
        "email",
        "report"
      ],
      "properties": {
        "workspaceName": {
          "type": "string",
          "minLength": 1,
          "maxLength": 36
        },
        "email": {
          "type": "boolean"
        },
        "report": {
          "type": "boolean"
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "settings-accordion"
}
`},"@/sample-data/previews/settings-demo.samples.json":{path:`settings-demo.samples.json`,content:`{
  "initialProfile": {
    "name": "Jiwoo Kim",
    "email": "jiwoo@example.com",
    "bio": "We build great products together."
  },
  "team": [
    {
      "name": "Jiwoo Kim",
      "email": "jiwoo@example.com",
      "role": "Administrator"
    },
    {
      "name": "Harin Seo",
      "email": "harin@example.com",
      "role": "Member"
    },
    {
      "name": "Yujin Min",
      "email": "yujin@example.com",
      "role": "Viewer"
    }
  ],
  "notifications": [
    true,
    false,
    true
  ],
  "notificationChannels": [
    {
      "id": "email",
      "title": "Email notifications",
      "text": "Updates to projects I participate in"
    },
    {
      "id": "weekly",
      "title": "Weekly report",
      "text": "Team progress, once a week"
    },
    {
      "id": "product",
      "title": "Product updates",
      "text": "New features and improvements"
    }
  ],
  "permissions": [
    {
      "id": "view",
      "label": "View project"
    },
    {
      "id": "edit",
      "label": "Edit project"
    },
    {
      "id": "team",
      "label": "Team management"
    },
    {
      "id": "billing",
      "label": "Billing management"
    }
  ],
  "roles": [
    {
      "value": "Administrator",
      "label": "Administrator",
      "permissions": [
        "view",
        "edit",
        "team",
        "billing"
      ]
    },
    {
      "value": "Member",
      "label": "Member",
      "permissions": [
        "view",
        "edit"
      ]
    },
    {
      "value": "Viewer",
      "label": "Viewer",
      "permissions": [
        "view"
      ]
    }
  ],
  "defaultInviteRole": "Member",
  "initialPermissionRole": "Member",
  "currentUserEmail": "jiwoo@example.com",
  "modes": [
    {
      "value": "light",
      "label": "Light"
    },
    {
      "value": "dark",
      "label": "Dark"
    }
  ],
  "densities": [
    {
      "value": "comfortable",
      "label": "Comfortable"
    },
    {
      "value": "compact",
      "label": "Compact"
    }
  ],
  "projects": [
    {
      "id": "1",
      "name": "Brand refresh",
      "status": "In progress"
    },
    {
      "id": "2",
      "name": "Website v2",
      "status": "In progress"
    },
    {
      "id": "3",
      "name": "Customer interviews",
      "status": "In progress"
    }
  ],
  "initialAppearance": {
    "mode": "light",
    "density": "comfortable"
  }
}
`},"@/sample-data/previews/settings-demo.schema.json":{path:`settings-demo.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "settings-demo portable workflow samples",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "initialProfile",
    "team",
    "notifications",
    "notificationChannels",
    "permissions",
    "roles",
    "defaultInviteRole",
    "initialPermissionRole",
    "currentUserEmail",
    "modes",
    "densities",
    "projects",
    "initialAppearance"
  ],
  "properties": {
    "initialProfile": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "name",
        "email",
        "bio"
      ],
      "properties": {
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string"
        },
        "bio": {
          "type": "string"
        }
      }
    },
    "team": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "name",
          "email",
          "role"
        ],
        "properties": {
          "name": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "role": {
            "type": "string"
          }
        }
      }
    },
    "notifications": {
      "type": "array",
      "items": {
        "type": "boolean"
      }
    },
    "notificationChannels": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "title",
          "text"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "title": {
            "type": "string"
          },
          "text": {
            "type": "string"
          }
        }
      }
    },
    "permissions": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "label": {
            "type": "string"
          }
        }
      }
    },
    "roles": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "value",
          "label",
          "permissions"
        ],
        "properties": {
          "value": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "permissions": {
            "type": "array",
            "items": {
              "type": "string"
            }
          }
        }
      }
    },
    "defaultInviteRole": {
      "type": "string"
    },
    "initialPermissionRole": {
      "type": "string"
    },
    "currentUserEmail": {
      "type": "string"
    },
    "modes": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "value",
          "label"
        ],
        "properties": {
          "value": {
            "type": "string"
          },
          "label": {
            "type": "string"
          }
        }
      }
    },
    "densities": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "value",
          "label"
        ],
        "properties": {
          "value": {
            "type": "string"
          },
          "label": {
            "type": "string"
          }
        }
      }
    },
    "projects": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "status"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "status": {
            "type": "string"
          }
        }
      }
    },
    "initialAppearance": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "mode",
        "density"
      ],
      "properties": {
        "mode": {
          "type": "string"
        },
        "density": {
          "type": "string"
        }
      }
    }
  }
}
`},"@/sample-data/previews/sidebar-layout.samples.json":{path:`sidebar-layout.samples.json`,content:`{
  "sections": [
    {
      "id": "projects",
      "label": "Project",
      "description": "Turn your ideas into the next result.",
      "subsections": [
        {
          "id": "all",
          "label": "All projects"
        },
        {
          "id": "active",
          "label": "In progress"
        },
        {
          "id": "archived",
          "label": "Archive"
        }
      ],
      "cards": [
        {
          "id": "dashboard",
          "title": "Customer dashboard",
          "description": "Design team · In progress",
          "groupId": "active"
        },
        {
          "id": "brand",
          "title": "Brand website",
          "description": "Product team · In progress",
          "groupId": "active"
        },
        {
          "id": "mobile",
          "title": "Mobile app",
          "description": "Development team · Archived",
          "groupId": "archived"
        }
      ]
    },
    {
      "id": "activity",
      "label": "Team activity",
      "description": "See the changes your team has made together.",
      "subsections": [
        {
          "id": "all",
          "label": "All activity"
        },
        {
          "id": "comments",
          "label": "Comments"
        },
        {
          "id": "changes",
          "label": "Change history"
        }
      ],
      "cards": [
        {
          "id": "feedback",
          "title": "Design feedback received",
          "description": "Check the latest feedback.",
          "groupId": "comments"
        },
        {
          "id": "done",
          "title": "Tasks completed this week",
          "description": "Check your team's progress.",
          "groupId": "changes"
        }
      ]
    },
    {
      "id": "settings",
      "label": "Settings",
      "description": "Create a workspace that fits your team.",
      "subsections": [
        {
          "id": "all",
          "label": "All settings"
        },
        {
          "id": "general",
          "label": "General"
        },
        {
          "id": "notifications",
          "label": "Notifications"
        }
      ],
      "cards": [
        {
          "id": "workspace",
          "title": "Workspace information",
          "description": "Basic information used by your team.",
          "groupId": "general"
        },
        {
          "id": "notice",
          "title": "Notification preferences",
          "description": "See only the updates you need.",
          "groupId": "notifications"
        }
      ]
    }
  ]
}
`},"@/sample-data/previews/sidebar-layout.schema.json":{path:`sidebar-layout.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "sections"
  ],
  "properties": {
    "sections": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "description",
          "subsections",
          "cards"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string",
            "minLength": 1
          },
          "description": {
            "type": "string",
            "minLength": 1
          },
          "subsections": {
            "type": "array",
            "items": {
              "type": "object",
              "additionalProperties": false,
              "required": [
                "id",
                "label"
              ],
              "properties": {
                "id": {
                  "type": "string",
                  "minLength": 1
                },
                "label": {
                  "type": "string",
                  "minLength": 1
                }
              }
            }
          },
          "cards": {
            "type": "array",
            "items": {
              "type": "object",
              "additionalProperties": false,
              "required": [
                "id",
                "title",
                "description",
                "groupId"
              ],
              "properties": {
                "id": {
                  "type": "string",
                  "minLength": 1
                },
                "title": {
                  "type": "string",
                  "minLength": 1
                },
                "description": {
                  "type": "string",
                  "minLength": 1
                },
                "groupId": {
                  "type": "string",
                  "minLength": 1
                }
              }
            }
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "sidebar-layout"
}
`},"@/sample-data/previews/sidebar-navigation.samples.json":{path:`sidebar-navigation.samples.json`,content:`{
  "items": [
    {
      "id": "dashboard",
      "label": "Dashboard",
      "icon": "dashboard",
      "description": "Completed tasks increased by 12 this week.",
      "value": "24",
      "metricLabel": "Tasks in progress"
    },
    {
      "id": "projects",
      "label": "Project",
      "icon": "projects",
      "description": "A space to gather your team's next ideas.",
      "value": "8",
      "metricLabel": "Projects in progress"
    },
    {
      "id": "team",
      "label": "Team members",
      "icon": "team",
      "description": "Different perspectives make better products.",
      "value": "6",
      "metricLabel": "Your teammates"
    },
    {
      "id": "settings",
      "label": "Settings",
      "icon": "settings",
      "description": "Customize the workspace for your team.",
      "value": "3",
      "metricLabel": "Configurable items"
    }
  ]
}
`},"@/sample-data/previews/sidebar-navigation.schema.json":{path:`sidebar-navigation.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "items"
  ],
  "properties": {
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string"
          },
          "icon": {
            "type": "string"
          },
          "description": {
            "type": "string"
          },
          "value": {
            "type": "string"
          },
          "metricLabel": {
            "type": "string"
          },
          "href": {
            "type": "string"
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/single-accordion.samples.json":{path:`single-accordion.samples.json`,content:`{
  "items": [
    {
      "id": "demo",
      "question": "Does this demo connect to a real service?",
      "answer": "The default example uses browser memory. Connect your service handlers for real persistence and authorization."
    },
    {
      "id": "theme",
      "question": "Can I change the component theme?",
      "answer": "Compare colors and light/dark modes using the site's composition panel and theme controls. Supplied code follows your application's theme variables."
    },
    {
      "id": "source",
      "question": "Where can I find the example source?",
      "answer": "In the Code tab, review and save the selected screen, shared logic, frame, CSS, JSON, and schema together."
    }
  ]
}
`},"@/sample-data/previews/single-accordion.schema.json":{path:`single-accordion.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "items"
  ],
  "properties": {
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "question",
          "answer"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "question": {
            "type": "string",
            "minLength": 1
          },
          "answer": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "single-accordion"
}
`},"@/sample-data/previews/single-file-upload.samples.json":{path:`single-file-upload.samples.json`,content:`{
  "description": "Try selecting and deleting a file. Keeps one file at a time."
}
`},"@/sample-data/previews/single-file-upload.schema.json":{path:`single-file-upload.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "single-file-upload",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "description"
  ],
  "properties": {
    "description": {
      "type": "string",
      "minLength": 1
    }
  }
}
`},"@/sample-data/previews/split-layout.samples.json":{path:`split-layout.samples.json`,content:`{
  "profile": {
    "name": "",
    "email": ""
  }
}
`},"@/sample-data/previews/split-layout.schema.json":{path:`split-layout.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "profile"
  ],
  "properties": {
    "profile": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "name",
        "email"
      ],
      "properties": {
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string"
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "split-layout"
}
`},"@/sample-data/previews/team-members.samples.json":{path:`team-members.samples.json`,content:`{
  "rows": [
    {
      "id": "member-0",
      "name": "Jiwoo Kim",
      "email": "jiwoo@acme.design",
      "role": "Administrator",
      "status": "Active"
    },
    {
      "id": "member-1",
      "name": "Harin Seo",
      "email": "harin@acme.design",
      "role": "Member",
      "status": "Active"
    },
    {
      "id": "member-2",
      "name": "Yujin Min",
      "email": "yujin@acme.design",
      "role": "Member",
      "status": "Invited"
    },
    {
      "id": "member-3",
      "name": "Doyun Lee",
      "email": "doyun@acme.design",
      "role": "Viewer",
      "status": "Active"
    },
    {
      "id": "member-4",
      "name": "Seojun Park",
      "email": "seojun@acme.design",
      "role": "Member",
      "status": "Active"
    },
    {
      "id": "member-5",
      "name": "Sua Jung",
      "email": "sua@acme.design",
      "role": "Administrator",
      "status": "Active"
    },
    {
      "id": "member-6",
      "name": "Arin Choi",
      "email": "arin@acme.design",
      "role": "Member",
      "status": "Invited"
    }
  ]
}
`},"@/sample-data/previews/team-members.schema.json":{path:`team-members.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "tables 0",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "rows"
  ],
  "properties": {
    "rows": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "email",
          "role",
          "status"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "role": {
            "type": "string"
          },
          "status": {
            "type": "string"
          }
        }
      }
    }
  }
}
`},"@/sample-data/previews/team-workspace.samples.json":{path:`team-workspace.samples.json`,content:`{
  "initialTeam": {
    "name": "Acme design team",
    "email": "team@example.com",
    "digest": true,
    "mentions": true,
    "role": "Editor"
  }
}
`},"@/sample-data/previews/team-workspace.schema.json":{path:`team-workspace.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "team-workspace",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "initialTeam"
  ],
  "properties": {
    "initialTeam": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "name",
        "email",
        "digest",
        "mentions",
        "role"
      ],
      "properties": {
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string"
        },
        "digest": {
          "type": "boolean"
        },
        "mentions": {
          "type": "boolean"
        },
        "role": {
          "type": "string"
        }
      }
    }
  }
}
`},"@/sample-data/previews/top-navigation-layout.samples.json":{path:`top-navigation-layout.samples.json`,content:`{
  "sections": [
    {
      "id": "projects",
      "label": "Project",
      "description": "Turn your ideas into the next result.",
      "subsections": [
        {
          "id": "all",
          "label": "All projects"
        },
        {
          "id": "active",
          "label": "In progress"
        },
        {
          "id": "archived",
          "label": "Archive"
        }
      ],
      "cards": [
        {
          "id": "dashboard",
          "title": "Customer dashboard",
          "description": "Design team · In progress",
          "groupId": "active"
        },
        {
          "id": "brand",
          "title": "Brand website",
          "description": "Product team · In progress",
          "groupId": "active"
        },
        {
          "id": "mobile",
          "title": "Mobile app",
          "description": "Development team · Archived",
          "groupId": "archived"
        }
      ]
    },
    {
      "id": "activity",
      "label": "Team activity",
      "description": "See the changes your team has made together.",
      "subsections": [
        {
          "id": "all",
          "label": "All activity"
        },
        {
          "id": "comments",
          "label": "Comments"
        },
        {
          "id": "changes",
          "label": "Change history"
        }
      ],
      "cards": [
        {
          "id": "feedback",
          "title": "Design feedback received",
          "description": "Check the latest feedback.",
          "groupId": "comments"
        },
        {
          "id": "done",
          "title": "Tasks completed this week",
          "description": "Check your team's progress.",
          "groupId": "changes"
        }
      ]
    },
    {
      "id": "settings",
      "label": "Settings",
      "description": "Create a workspace that fits your team.",
      "subsections": [
        {
          "id": "all",
          "label": "All settings"
        },
        {
          "id": "general",
          "label": "General"
        },
        {
          "id": "notifications",
          "label": "Notifications"
        }
      ],
      "cards": [
        {
          "id": "workspace",
          "title": "Workspace information",
          "description": "Basic information used by your team.",
          "groupId": "general"
        },
        {
          "id": "notice",
          "title": "Notification preferences",
          "description": "See only the updates you need.",
          "groupId": "notifications"
        }
      ]
    }
  ]
}
`},"@/sample-data/previews/top-navigation-layout.schema.json":{path:`top-navigation-layout.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "sections"
  ],
  "properties": {
    "sections": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "description",
          "subsections",
          "cards"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string",
            "minLength": 1
          },
          "description": {
            "type": "string",
            "minLength": 1
          },
          "subsections": {
            "type": "array",
            "items": {
              "type": "object",
              "additionalProperties": false,
              "required": [
                "id",
                "label"
              ],
              "properties": {
                "id": {
                  "type": "string",
                  "minLength": 1
                },
                "label": {
                  "type": "string",
                  "minLength": 1
                }
              }
            }
          },
          "cards": {
            "type": "array",
            "items": {
              "type": "object",
              "additionalProperties": false,
              "required": [
                "id",
                "title",
                "description",
                "groupId"
              ],
              "properties": {
                "id": {
                  "type": "string",
                  "minLength": 1
                },
                "title": {
                  "type": "string",
                  "minLength": 1
                },
                "description": {
                  "type": "string",
                  "minLength": 1
                },
                "groupId": {
                  "type": "string",
                  "minLength": 1
                }
              }
            }
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "top-navigation-layout"
}
`},"@/sample-data/previews/upload-errors.samples.json":{path:`upload-errors.samples.json`,content:`{
  "description": "Review format/size errors, then choose a valid file again."
}
`},"@/sample-data/previews/upload-errors.schema.json":{path:`upload-errors.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "upload-errors",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "description"
  ],
  "properties": {
    "description": {
      "type": "string",
      "minLength": 1
    }
  }
}
`},"@/sample-data/previews/usage-meter.samples.json":{path:`usage-meter.samples.json`,content:`{
  "meters": [
    {
      "id": "projects",
      "label": "Project",
      "value": 64,
      "limit": 100,
      "unit": " items"
    },
    {
      "id": "storage",
      "label": "Storage",
      "value": 8,
      "limit": 10,
      "unit": "GB"
    },
    {
      "id": "members",
      "label": "Team members",
      "value": 6,
      "limit": 10,
      "unit": " people"
    }
  ]
}
`},"@/sample-data/previews/usage-meter.schema.json":{path:`usage-meter.schema.json`,content:`{
  "type": "object",
  "additionalProperties": false,
  "required": [
    "meters"
  ],
  "properties": {
    "meters": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "value",
          "limit",
          "unit"
        ],
        "properties": {
          "id": {
            "type": "string",
            "minLength": 1
          },
          "label": {
            "type": "string",
            "minLength": 1
          },
          "value": {
            "type": "number",
            "minimum": 0
          },
          "limit": {
            "type": [
              "number",
              "null"
            ],
            "minimum": 0
          },
          "unit": {
            "type": "string",
            "minLength": 1
          }
        }
      }
    }
  },
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "usage-meter"
}
`}};function S(e,t=`Example.tsx`){let n=[],r=new Set;return[{path:t,content:e.replace(/from (["'])(@\/sample-data\/previews\/[^"']+\.json)\1/g,(e,t,u)=>{let a=x[u];if(!a)throw Error(`Missing sample file: `+u);if(!r.has(a.path)){n.push(a),r.add(a.path);let e=x[u.replace(`.samples.json`,`.schema.json`)];e&&!r.has(e.path)&&(n.push(e),r.add(e.path))}return`from `+t+`./`+a.path+t})},...n]}function C(e){let t=e[0].content;for(let n of e.slice(1))if(n.path.endsWith(`.json`)&&!n.path.includes(`.schema.`)){let e=n.path.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`);t=t.replace(RegExp(`import ([A-Za-z_$][\\w$]*) from ["\\']\\./`+e+`["\\'];?`,`g`),(e,t)=>`const `+t+` = `+n.content.trim())}return t}function w({files:r,notify:u,selectedLabel:a,installCommand:c,showQuickStart:f=!0,publicRegistryId:p,showPublicInstall:m=!0}){let h=g.useId(),v=r.some(e=>e.path.endsWith(`.css`)),x=r.find(e=>e.path.endsWith(`Frame.tsx`)),S=r.slice(1).every(e=>e.path.endsWith(`.json`)),w=r.some(e=>e.path.endsWith(`.json`)&&!e.path.includes(`schema`));async function T(e){try{await navigator.clipboard.writeText(e),u(`File contents copied.`)}catch{u(`Clipboard access is restricted. Select and copy the code below manually.`)}}function E(e){return e.path===r[0].path?`TSX`:e.path.endsWith(`.css`)?`Dedicated CSS`:e.path===x?.path?`Shared frame`:e.path.endsWith(`-shared.tsx`)?`Shared logic`:e.path.endsWith(`.json`)?e.path.includes(`schema`)?`JSON Schema`:r.filter(e=>e.path.endsWith(`.json`)&&!e.path.includes(`schema`)).length>1?e.path:`Sample JSON`:e.path}return _.jsxs(`section`,{className:`example-code-files`,"aria-labelledby":h+`-title`,children:[_.jsx(`h3`,{id:h+`-title`,children:a?t(a)+t(` Code`):t(v?`Use with the shared frame and styles`:w?`Use TSX and sample JSON separately`:`Complete usage code`)}),t(a)&&t(_.jsxs(`p`,{children:[`The first TSX is `,_.jsx(`strong`,{children:t(a)}),` One usage file. Changing the example on the right updates this file and its code together.`]})),t(p)&&t(m)&&t(_.jsx(b,{itemId:p,entry:r[0].path,onCopy:T})),t(p)&&t(_.jsx(`p`,{children:`‘Connect files and run’ below is for running the ZIP or moving files yourself. If you installed from the public Registry, use the install location and page connection code above.`})),_.jsx(y,{showQuickStart:f,selectedLabel:a,files:r,installCommand:c,onCopy:T}),_.jsxs(i,{defaultValue:r[0].path,children:[_.jsx(o,{"aria-label":t(`Choose example file`),children:t(r.map(e=>_.jsx(s,{value:e.path,title:t(e.path),children:t(E(e))},e.path)))}),t(r.map(r=>_.jsxs(l,{value:r.path,children:[_.jsxs(`div`,{className:`example-file-heading`,children:[_.jsx(`strong`,{children:t(r.path)}),_.jsx(`span`,{children:r.path.includes(`schema`)?t(`Optional file for data validation`):t(`Files required to run`)})]}),_.jsxs(`div`,{className:`example-file-actions`,children:[_.jsxs(d,{variant:`outline`,onClick:()=>void T(r.content),children:[_.jsx(n,{"aria-hidden":`true`}),r.path.endsWith(`.tsx`)?t(`TSX`):r.path.endsWith(`.css`)?t(`CSS`):t(E(r)),t(` `),`Copy`]}),_.jsxs(d,{variant:`outline`,onClick:()=>function(e){let t=URL.createObjectURL(new Blob([e.content],{type:e.path.endsWith(`.json`)?`application/json;charset=utf-8`:`text/plain;charset=utf-8`})),n=document.createElement(`a`);n.href=t,n.download=e.path,n.click(),window.setTimeout(()=>URL.revokeObjectURL(t),1e3)}(r),children:[_.jsx(e,{"aria-hidden":`true`}),`Save file`]})]}),_.jsx(`pre`,{tabIndex:0,"aria-label":t(r.path),children:_.jsx(`code`,{children:r.content})})]},r.path)))]},r[0].path+r.map(e=>e.path).join()),t(w)&&t(S)&&t(_.jsxs(`details`,{children:[_.jsx(`summary`,{children:`Run quickly in one file · Optional`}),_.jsx(`div`,{className:`example-file-actions`,children:_.jsx(d,{variant:`outline`,onClick:()=>void T(C(r)),children:`Copy single-file TSX`})}),_.jsx(`p`,{children:`Verification code with sample data embedded in TSX. The recommended usage is the separate-file approach above.`}),_.jsx(`pre`,{tabIndex:0,"aria-label":t(`Single-file TSX`),children:_.jsx(`code`,{children:C(r)})})]}))]})}var T={"account-access":[{path:`account-access.samples.json`,content:`{
  "initialEmail": "",
  "verificationCode": "123456",
  "resetToken": "preview-token-not-valid-for-real-accounts"
}
`},{path:`account-access.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "account-access sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "initialEmail",
    "verificationCode",
    "resetToken"
  ],
  "properties": {
    "initialEmail": {
      "type": "string"
    },
    "verificationCode": {
      "type": "string"
    },
    "resetToken": {
      "type": "string"
    }
  }
}
`}],"analytics-report":[{path:`analytics-report.samples.json`,content:`{
  "periods": [
    {
      "id": "7d",
      "label": "Last 7 days"
    },
    {
      "id": "30d",
      "label": "Last 30 days"
    },
    {
      "id": "90d",
      "label": "Last 90 days"
    }
  ],
  "current": {
    "7d": [
      {
        "id": "7-6-0",
        "date": "2026-11-05",
        "segment": "Organic",
        "visits": 127,
        "conversions": 8,
        "revenue": 53340
      },
      {
        "id": "7-6-1",
        "date": "2026-11-05",
        "segment": "Referral",
        "visits": 162,
        "conversions": 10,
        "revenue": 68040
      },
      {
        "id": "7-5-0",
        "date": "2026-11-06",
        "segment": "Organic",
        "visits": 134,
        "conversions": 8,
        "revenue": 56280
      },
      {
        "id": "7-5-1",
        "date": "2026-11-06",
        "segment": "Referral",
        "visits": 169,
        "conversions": 10,
        "revenue": 70980
      },
      {
        "id": "7-4-0",
        "date": "2026-11-07",
        "segment": "Organic",
        "visits": 141,
        "conversions": 8,
        "revenue": 59220
      },
      {
        "id": "7-4-1",
        "date": "2026-11-07",
        "segment": "Referral",
        "visits": 176,
        "conversions": 11,
        "revenue": 73920
      },
      {
        "id": "7-3-0",
        "date": "2026-11-08",
        "segment": "Organic",
        "visits": 148,
        "conversions": 9,
        "revenue": 62160
      },
      {
        "id": "7-3-1",
        "date": "2026-11-08",
        "segment": "Referral",
        "visits": 183,
        "conversions": 11,
        "revenue": 76860
      },
      {
        "id": "7-2-0",
        "date": "2026-11-09",
        "segment": "Organic",
        "visits": 155,
        "conversions": 9,
        "revenue": 65100
      },
      {
        "id": "7-2-1",
        "date": "2026-11-09",
        "segment": "Referral",
        "visits": 190,
        "conversions": 11,
        "revenue": 79800
      },
      {
        "id": "7-1-0",
        "date": "2026-11-10",
        "segment": "Organic",
        "visits": 162,
        "conversions": 10,
        "revenue": 68040
      },
      {
        "id": "7-1-1",
        "date": "2026-11-10",
        "segment": "Referral",
        "visits": 197,
        "conversions": 12,
        "revenue": 82740
      },
      {
        "id": "7-0-0",
        "date": "2026-11-11",
        "segment": "Organic",
        "visits": 169,
        "conversions": 10,
        "revenue": 70980
      },
      {
        "id": "7-0-1",
        "date": "2026-11-11",
        "segment": "Referral",
        "visits": 204,
        "conversions": 12,
        "revenue": 85680
      }
    ],
    "30d": [
      {
        "id": "30-25-0",
        "date": "2026-10-17",
        "segment": "Organic",
        "visits": 310,
        "conversions": 19,
        "revenue": 130200
      },
      {
        "id": "30-25-1",
        "date": "2026-10-17",
        "segment": "Referral",
        "visits": 380,
        "conversions": 23,
        "revenue": 159600
      },
      {
        "id": "30-20-0",
        "date": "2026-10-22",
        "segment": "Organic",
        "visits": 380,
        "conversions": 23,
        "revenue": 159600
      },
      {
        "id": "30-20-1",
        "date": "2026-10-22",
        "segment": "Referral",
        "visits": 450,
        "conversions": 27,
        "revenue": 189000
      },
      {
        "id": "30-15-0",
        "date": "2026-10-27",
        "segment": "Organic",
        "visits": 450,
        "conversions": 27,
        "revenue": 189000
      },
      {
        "id": "30-15-1",
        "date": "2026-10-27",
        "segment": "Referral",
        "visits": 520,
        "conversions": 31,
        "revenue": 218400
      },
      {
        "id": "30-10-0",
        "date": "2026-11-01",
        "segment": "Organic",
        "visits": 520,
        "conversions": 31,
        "revenue": 218400
      },
      {
        "id": "30-10-1",
        "date": "2026-11-01",
        "segment": "Referral",
        "visits": 590,
        "conversions": 35,
        "revenue": 247800
      },
      {
        "id": "30-5-0",
        "date": "2026-11-06",
        "segment": "Organic",
        "visits": 590,
        "conversions": 35,
        "revenue": 247800
      },
      {
        "id": "30-5-1",
        "date": "2026-11-06",
        "segment": "Referral",
        "visits": 660,
        "conversions": 40,
        "revenue": 277200
      },
      {
        "id": "30-0-0",
        "date": "2026-11-11",
        "segment": "Organic",
        "visits": 660,
        "conversions": 40,
        "revenue": 277200
      },
      {
        "id": "30-0-1",
        "date": "2026-11-11",
        "segment": "Referral",
        "visits": 730,
        "conversions": 44,
        "revenue": 306600
      }
    ],
    "90d": [
      {
        "id": "90-80-0",
        "date": "2026-08-23",
        "segment": "Organic",
        "visits": 570,
        "conversions": 34,
        "revenue": 239400
      },
      {
        "id": "90-80-1",
        "date": "2026-08-23",
        "segment": "Referral",
        "visits": 675,
        "conversions": 41,
        "revenue": 283500
      },
      {
        "id": "90-70-0",
        "date": "2026-09-02",
        "segment": "Organic",
        "visits": 780,
        "conversions": 47,
        "revenue": 327600
      },
      {
        "id": "90-70-1",
        "date": "2026-09-02",
        "segment": "Referral",
        "visits": 885,
        "conversions": 53,
        "revenue": 371700
      },
      {
        "id": "90-60-0",
        "date": "2026-09-12",
        "segment": "Organic",
        "visits": 990,
        "conversions": 59,
        "revenue": 415800
      },
      {
        "id": "90-60-1",
        "date": "2026-09-12",
        "segment": "Referral",
        "visits": 1095,
        "conversions": 66,
        "revenue": 459900
      },
      {
        "id": "90-50-0",
        "date": "2026-09-22",
        "segment": "Organic",
        "visits": 1200,
        "conversions": 72,
        "revenue": 504000
      },
      {
        "id": "90-50-1",
        "date": "2026-09-22",
        "segment": "Referral",
        "visits": 1305,
        "conversions": 78,
        "revenue": 548100
      },
      {
        "id": "90-40-0",
        "date": "2026-10-02",
        "segment": "Organic",
        "visits": 1410,
        "conversions": 85,
        "revenue": 592200
      },
      {
        "id": "90-40-1",
        "date": "2026-10-02",
        "segment": "Referral",
        "visits": 1515,
        "conversions": 91,
        "revenue": 636300
      },
      {
        "id": "90-30-0",
        "date": "2026-10-12",
        "segment": "Organic",
        "visits": 1620,
        "conversions": 97,
        "revenue": 680400
      },
      {
        "id": "90-30-1",
        "date": "2026-10-12",
        "segment": "Referral",
        "visits": 1725,
        "conversions": 104,
        "revenue": 724500
      },
      {
        "id": "90-20-0",
        "date": "2026-10-22",
        "segment": "Organic",
        "visits": 1830,
        "conversions": 110,
        "revenue": 768600
      },
      {
        "id": "90-20-1",
        "date": "2026-10-22",
        "segment": "Referral",
        "visits": 1935,
        "conversions": 116,
        "revenue": 812700
      },
      {
        "id": "90-10-0",
        "date": "2026-11-01",
        "segment": "Organic",
        "visits": 2040,
        "conversions": 122,
        "revenue": 856800
      },
      {
        "id": "90-10-1",
        "date": "2026-11-01",
        "segment": "Referral",
        "visits": 2145,
        "conversions": 129,
        "revenue": 900900
      },
      {
        "id": "90-0-0",
        "date": "2026-11-11",
        "segment": "Organic",
        "visits": 2250,
        "conversions": 135,
        "revenue": 945000
      },
      {
        "id": "90-0-1",
        "date": "2026-11-11",
        "segment": "Referral",
        "visits": 2355,
        "conversions": 141,
        "revenue": 989100
      }
    ]
  },
  "previous": {
    "7d": [
      {
        "id": "prev-7-6-0",
        "date": "2026-10-29",
        "segment": "Organic",
        "visits": 104,
        "conversions": 7,
        "revenue": 45339
      },
      {
        "id": "prev-7-6-1",
        "date": "2026-10-29",
        "segment": "Referral",
        "visits": 133,
        "conversions": 9,
        "revenue": 57834
      },
      {
        "id": "prev-7-5-0",
        "date": "2026-10-30",
        "segment": "Organic",
        "visits": 110,
        "conversions": 7,
        "revenue": 47838
      },
      {
        "id": "prev-7-5-1",
        "date": "2026-10-30",
        "segment": "Referral",
        "visits": 139,
        "conversions": 9,
        "revenue": 60333
      },
      {
        "id": "prev-7-4-0",
        "date": "2026-10-31",
        "segment": "Organic",
        "visits": 116,
        "conversions": 7,
        "revenue": 50337
      },
      {
        "id": "prev-7-4-1",
        "date": "2026-10-31",
        "segment": "Referral",
        "visits": 144,
        "conversions": 10,
        "revenue": 62832
      },
      {
        "id": "prev-7-3-0",
        "date": "2026-11-01",
        "segment": "Organic",
        "visits": 121,
        "conversions": 8,
        "revenue": 52836
      },
      {
        "id": "prev-7-3-1",
        "date": "2026-11-01",
        "segment": "Referral",
        "visits": 150,
        "conversions": 10,
        "revenue": 65331
      },
      {
        "id": "prev-7-2-0",
        "date": "2026-11-02",
        "segment": "Organic",
        "visits": 127,
        "conversions": 8,
        "revenue": 55335
      },
      {
        "id": "prev-7-2-1",
        "date": "2026-11-02",
        "segment": "Referral",
        "visits": 156,
        "conversions": 10,
        "revenue": 67830
      },
      {
        "id": "prev-7-1-0",
        "date": "2026-11-03",
        "segment": "Organic",
        "visits": 133,
        "conversions": 9,
        "revenue": 57834
      },
      {
        "id": "prev-7-1-1",
        "date": "2026-11-03",
        "segment": "Referral",
        "visits": 162,
        "conversions": 11,
        "revenue": 70329
      },
      {
        "id": "prev-7-0-0",
        "date": "2026-11-04",
        "segment": "Organic",
        "visits": 139,
        "conversions": 9,
        "revenue": 60333
      },
      {
        "id": "prev-7-0-1",
        "date": "2026-11-04",
        "segment": "Referral",
        "visits": 167,
        "conversions": 11,
        "revenue": 72828
      }
    ],
    "30d": [
      {
        "id": "prev-30-25-0",
        "date": "2026-09-17",
        "segment": "Organic",
        "visits": 254,
        "conversions": 17,
        "revenue": 110670
      },
      {
        "id": "prev-30-25-1",
        "date": "2026-09-17",
        "segment": "Referral",
        "visits": 312,
        "conversions": 21,
        "revenue": 135660
      },
      {
        "id": "prev-30-20-0",
        "date": "2026-09-22",
        "segment": "Organic",
        "visits": 312,
        "conversions": 21,
        "revenue": 135660
      },
      {
        "id": "prev-30-20-1",
        "date": "2026-09-22",
        "segment": "Referral",
        "visits": 369,
        "conversions": 24,
        "revenue": 160650
      },
      {
        "id": "prev-30-15-0",
        "date": "2026-09-27",
        "segment": "Organic",
        "visits": 369,
        "conversions": 24,
        "revenue": 160650
      },
      {
        "id": "prev-30-15-1",
        "date": "2026-09-27",
        "segment": "Referral",
        "visits": 426,
        "conversions": 28,
        "revenue": 185640
      },
      {
        "id": "prev-30-10-0",
        "date": "2026-10-02",
        "segment": "Organic",
        "visits": 426,
        "conversions": 28,
        "revenue": 185640
      },
      {
        "id": "prev-30-10-1",
        "date": "2026-10-02",
        "segment": "Referral",
        "visits": 484,
        "conversions": 32,
        "revenue": 210630
      },
      {
        "id": "prev-30-5-0",
        "date": "2026-10-07",
        "segment": "Organic",
        "visits": 484,
        "conversions": 32,
        "revenue": 210630
      },
      {
        "id": "prev-30-5-1",
        "date": "2026-10-07",
        "segment": "Referral",
        "visits": 541,
        "conversions": 36,
        "revenue": 235620
      },
      {
        "id": "prev-30-0-0",
        "date": "2026-10-12",
        "segment": "Organic",
        "visits": 541,
        "conversions": 36,
        "revenue": 235620
      },
      {
        "id": "prev-30-0-1",
        "date": "2026-10-12",
        "segment": "Referral",
        "visits": 599,
        "conversions": 40,
        "revenue": 260610
      }
    ],
    "90d": [
      {
        "id": "prev-90-80-0",
        "date": "2026-05-25",
        "segment": "Organic",
        "visits": 467,
        "conversions": 31,
        "revenue": 203490
      },
      {
        "id": "prev-90-80-1",
        "date": "2026-05-25",
        "segment": "Referral",
        "visits": 554,
        "conversions": 37,
        "revenue": 240975
      },
      {
        "id": "prev-90-70-0",
        "date": "2026-06-04",
        "segment": "Organic",
        "visits": 640,
        "conversions": 42,
        "revenue": 278460
      },
      {
        "id": "prev-90-70-1",
        "date": "2026-06-04",
        "segment": "Referral",
        "visits": 726,
        "conversions": 48,
        "revenue": 315945
      },
      {
        "id": "prev-90-60-0",
        "date": "2026-06-14",
        "segment": "Organic",
        "visits": 812,
        "conversions": 53,
        "revenue": 353430
      },
      {
        "id": "prev-90-60-1",
        "date": "2026-06-14",
        "segment": "Referral",
        "visits": 898,
        "conversions": 59,
        "revenue": 390915
      },
      {
        "id": "prev-90-50-0",
        "date": "2026-06-24",
        "segment": "Organic",
        "visits": 984,
        "conversions": 65,
        "revenue": 428400
      },
      {
        "id": "prev-90-50-1",
        "date": "2026-06-24",
        "segment": "Referral",
        "visits": 1070,
        "conversions": 70,
        "revenue": 465885
      },
      {
        "id": "prev-90-40-0",
        "date": "2026-07-04",
        "segment": "Organic",
        "visits": 1156,
        "conversions": 77,
        "revenue": 503370
      },
      {
        "id": "prev-90-40-1",
        "date": "2026-07-04",
        "segment": "Referral",
        "visits": 1242,
        "conversions": 82,
        "revenue": 540855
      },
      {
        "id": "prev-90-30-0",
        "date": "2026-07-14",
        "segment": "Organic",
        "visits": 1328,
        "conversions": 87,
        "revenue": 578340
      },
      {
        "id": "prev-90-30-1",
        "date": "2026-07-14",
        "segment": "Referral",
        "visits": 1415,
        "conversions": 94,
        "revenue": 615825
      },
      {
        "id": "prev-90-20-0",
        "date": "2026-07-24",
        "segment": "Organic",
        "visits": 1501,
        "conversions": 99,
        "revenue": 653310
      },
      {
        "id": "prev-90-20-1",
        "date": "2026-07-24",
        "segment": "Referral",
        "visits": 1587,
        "conversions": 104,
        "revenue": 690795
      },
      {
        "id": "prev-90-10-0",
        "date": "2026-08-03",
        "segment": "Organic",
        "visits": 1673,
        "conversions": 110,
        "revenue": 728280
      },
      {
        "id": "prev-90-10-1",
        "date": "2026-08-03",
        "segment": "Referral",
        "visits": 1759,
        "conversions": 116,
        "revenue": 765765
      },
      {
        "id": "prev-90-0-0",
        "date": "2026-08-13",
        "segment": "Organic",
        "visits": 1845,
        "conversions": 122,
        "revenue": 803250
      },
      {
        "id": "prev-90-0-1",
        "date": "2026-08-13",
        "segment": "Referral",
        "visits": 1931,
        "conversions": 127,
        "revenue": 840735
      }
    ]
  }
}
`},{path:`analytics-report.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "analytics-report sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "periods",
    "current",
    "previous"
  ],
  "properties": {
    "periods": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "label": {
            "type": "string"
          }
        }
      }
    },
    "current": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "7d",
        "30d",
        "90d"
      ],
      "properties": {
        "7d": {
          "type": "array",
          "items": {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "id",
              "date",
              "segment",
              "visits",
              "conversions",
              "revenue"
            ],
            "properties": {
              "id": {
                "type": "string"
              },
              "date": {
                "type": "string"
              },
              "segment": {
                "type": "string"
              },
              "visits": {
                "type": "number"
              },
              "conversions": {
                "type": "number"
              },
              "revenue": {
                "type": "number"
              }
            }
          }
        },
        "30d": {
          "type": "array",
          "items": {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "id",
              "date",
              "segment",
              "visits",
              "conversions",
              "revenue"
            ],
            "properties": {
              "id": {
                "type": "string"
              },
              "date": {
                "type": "string"
              },
              "segment": {
                "type": "string"
              },
              "visits": {
                "type": "number"
              },
              "conversions": {
                "type": "number"
              },
              "revenue": {
                "type": "number"
              }
            }
          }
        },
        "90d": {
          "type": "array",
          "items": {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "id",
              "date",
              "segment",
              "visits",
              "conversions",
              "revenue"
            ],
            "properties": {
              "id": {
                "type": "string"
              },
              "date": {
                "type": "string"
              },
              "segment": {
                "type": "string"
              },
              "visits": {
                "type": "number"
              },
              "conversions": {
                "type": "number"
              },
              "revenue": {
                "type": "number"
              }
            }
          }
        }
      }
    },
    "previous": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "7d",
        "30d",
        "90d"
      ],
      "properties": {
        "7d": {
          "type": "array",
          "items": {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "id",
              "date",
              "segment",
              "visits",
              "conversions",
              "revenue"
            ],
            "properties": {
              "id": {
                "type": "string"
              },
              "date": {
                "type": "string"
              },
              "segment": {
                "type": "string"
              },
              "visits": {
                "type": "number"
              },
              "conversions": {
                "type": "number"
              },
              "revenue": {
                "type": "number"
              }
            }
          }
        },
        "30d": {
          "type": "array",
          "items": {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "id",
              "date",
              "segment",
              "visits",
              "conversions",
              "revenue"
            ],
            "properties": {
              "id": {
                "type": "string"
              },
              "date": {
                "type": "string"
              },
              "segment": {
                "type": "string"
              },
              "visits": {
                "type": "number"
              },
              "conversions": {
                "type": "number"
              },
              "revenue": {
                "type": "number"
              }
            }
          }
        },
        "90d": {
          "type": "array",
          "items": {
            "type": "object",
            "additionalProperties": false,
            "required": [
              "id",
              "date",
              "segment",
              "visits",
              "conversions",
              "revenue"
            ],
            "properties": {
              "id": {
                "type": "string"
              },
              "date": {
                "type": "string"
              },
              "segment": {
                "type": "string"
              },
              "visits": {
                "type": "number"
              },
              "conversions": {
                "type": "number"
              },
              "revenue": {
                "type": "number"
              }
            }
          }
        }
      }
    }
  }
}
`}],"content-editor":[{path:`content-editor.samples.json`,content:`{
  "document": {
    "id": "content-1",
    "title": "Product update",
    "slug": "product-update",
    "body": "# Product update\\n\\nA clear **headline** and a short introduction.\\n\\n## What is new\\n- Improved navigation\\n- Accessible controls\\n- A useful next step",
    "category": "News",
    "tags": [
      "product",
      "ui"
    ],
    "coverUrl": "",
    "status": "draft",
    "publishAt": "",
    "revision": 1
  }
}
`},{path:`content-editor.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "content-editor sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "document"
  ],
  "properties": {
    "document": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "id",
        "title",
        "slug",
        "body",
        "category",
        "tags",
        "coverUrl",
        "status",
        "publishAt",
        "revision"
      ],
      "properties": {
        "id": {
          "type": "string"
        },
        "title": {
          "type": "string"
        },
        "slug": {
          "type": "string"
        },
        "body": {
          "type": "string"
        },
        "category": {
          "type": "string"
        },
        "tags": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "coverUrl": {
          "type": "string"
        },
        "status": {
          "type": "string",
          "enum": [
            "draft",
            "scheduled",
            "published",
            "archived"
          ]
        },
        "publishAt": {
          "type": "string"
        },
        "revision": {
          "type": "number"
        }
      }
    }
  }
}
`}],"content-manager":[{path:`content-manager.samples.json`,content:`{
  "documents": [
    {
      "id": "content-1",
      "title": "Product update",
      "slug": "product-update",
      "body": "# Product update\\n\\nA clear **headline** and a short introduction.\\n\\n## What is new\\n- Improved navigation\\n- Accessible controls\\n- A useful next step",
      "category": "News",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "draft",
      "publishAt": "",
      "revision": 1
    },
    {
      "id": "content-2",
      "title": "Getting started",
      "slug": "getting-started",
      "body": "# Getting started\\n\\nA clear **headline** and a short introduction.\\n\\n## What is new\\n- Improved navigation\\n- Accessible controls\\n- A useful next step",
      "category": "Guides",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "published",
      "publishAt": "",
      "revision": 2
    },
    {
      "id": "content-3",
      "title": "Workspace guide",
      "slug": "workspace-guide",
      "body": "# Workspace guide\\n\\nA clear **headline** and a short introduction.\\n\\n## What is new\\n- Improved navigation\\n- Accessible controls\\n- A useful next step",
      "category": "News",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "published",
      "publishAt": "",
      "revision": 3
    },
    {
      "id": "content-4",
      "title": "Release preview",
      "slug": "release-preview",
      "body": "# Release preview\\n\\nA clear **headline** and a short introduction.\\n\\n## What is new\\n- Improved navigation\\n- Accessible controls\\n- A useful next step",
      "category": "Guides",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "scheduled",
      "publishAt": "2040-12-01T01:00:00.000Z",
      "revision": 4
    },
    {
      "id": "content-5",
      "title": "Team handbook",
      "slug": "team-handbook",
      "body": "# Team handbook\\n\\nA clear **headline** and a short introduction.\\n\\n## What is new\\n- Improved navigation\\n- Accessible controls\\n- A useful next step",
      "category": "News",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "published",
      "publishAt": "",
      "revision": 5
    },
    {
      "id": "content-6",
      "title": "API notes",
      "slug": "api-notes",
      "body": "# API notes\\n\\nA clear **headline** and a short introduction.\\n\\n## What is new\\n- Improved navigation\\n- Accessible controls\\n- A useful next step",
      "category": "Guides",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "draft",
      "publishAt": "",
      "revision": 6
    },
    {
      "id": "content-7",
      "title": "Design checklist",
      "slug": "design-checklist",
      "body": "# Design checklist\\n\\nA clear **headline** and a short introduction.\\n\\n## What is new\\n- Improved navigation\\n- Accessible controls\\n- A useful next step",
      "category": "News",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "published",
      "publishAt": "",
      "revision": 7
    },
    {
      "id": "content-8",
      "title": "Migration story",
      "slug": "migration-story",
      "body": "# Migration story\\n\\nA clear **headline** and a short introduction.\\n\\n## What is new\\n- Improved navigation\\n- Accessible controls\\n- A useful next step",
      "category": "Guides",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "scheduled",
      "publishAt": "2040-12-01T01:00:00.000Z",
      "revision": 8
    },
    {
      "id": "content-9",
      "title": "Launch draft",
      "slug": "launch-draft",
      "body": "# Launch draft\\n\\nA clear **headline** and a short introduction.\\n\\n## What is new\\n- Improved navigation\\n- Accessible controls\\n- A useful next step",
      "category": "News",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "draft",
      "publishAt": "",
      "revision": 9
    },
    {
      "id": "content-10",
      "title": "Archived article",
      "slug": "archived-article",
      "body": "# Archived article\\n\\nA clear **headline** and a short introduction.\\n\\n## What is new\\n- Improved navigation\\n- Accessible controls\\n- A useful next step",
      "category": "Guides",
      "tags": [
        "product",
        "ui"
      ],
      "coverUrl": "",
      "status": "archived",
      "publishAt": "",
      "revision": 10
    }
  ],
  "authors": [
    "Ari Lee",
    "Morgan Kim",
    "Casey Park"
  ]
}
`},{path:`content-manager.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "content-manager sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "documents",
    "authors"
  ],
  "properties": {
    "documents": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "title",
          "slug",
          "body",
          "category",
          "tags",
          "coverUrl",
          "status",
          "publishAt",
          "revision"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "title": {
            "type": "string"
          },
          "slug": {
            "type": "string"
          },
          "body": {
            "type": "string"
          },
          "category": {
            "type": "string"
          },
          "tags": {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "coverUrl": {
            "type": "string"
          },
          "status": {
            "type": "string",
            "enum": [
              "draft",
              "scheduled",
              "published",
              "archived"
            ]
          },
          "publishAt": {
            "type": "string"
          },
          "revision": {
            "type": "number"
          }
        }
      }
    },
    "authors": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
`}],"customer-manager":[{path:`customer-manager.samples.json`,content:`{
  "initial": [
    {
      "id": "1",
      "name": "Example customer 1",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact0@example.com",
      "owner": "Design team",
      "status": "Prospect",
      "note": ""
    },
    {
      "id": "2",
      "name": "Example customer 2",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact1@example.com",
      "owner": "Design team",
      "status": "Prospect",
      "note": ""
    },
    {
      "id": "3",
      "name": "Example customer 3",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact2@example.com",
      "owner": "Design team",
      "status": "Prospect",
      "note": ""
    },
    {
      "id": "4",
      "name": "Example customer 4",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact3@example.com",
      "owner": "Design team",
      "status": "Prospect",
      "note": ""
    },
    {
      "id": "5",
      "name": "Example customer 5",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact4@example.com",
      "owner": "Design team",
      "status": "Prospect",
      "note": ""
    },
    {
      "id": "6",
      "name": "Example customer 6",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact5@example.com",
      "owner": "Design team",
      "status": "Prospect",
      "note": ""
    },
    {
      "id": "7",
      "name": "Example customer 7",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact6@example.com",
      "owner": "Design team",
      "status": "Prospect",
      "note": ""
    },
    {
      "id": "8",
      "name": "Example customer 8",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact7@example.com",
      "owner": "Design team",
      "status": "Prospect",
      "note": ""
    },
    {
      "id": "9",
      "name": "Example customer 9",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact8@example.com",
      "owner": "Design team",
      "status": "Prospect",
      "note": ""
    },
    {
      "id": "10",
      "name": "Example customer 10",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact9@example.com",
      "owner": "Design team",
      "status": "Prospect",
      "note": ""
    },
    {
      "id": "11",
      "name": "Example customer 11",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact10@example.com",
      "owner": "Design team",
      "status": "Prospect",
      "note": ""
    },
    {
      "id": "12",
      "name": "Example customer 12",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact11@example.com",
      "owner": "Design team",
      "status": "Prospect",
      "note": ""
    }
  ]
}
`},{path:`customer-manager.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "customer-manager sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "initial"
  ],
  "properties": {
    "initial": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "company",
          "phone",
          "email",
          "owner",
          "status",
          "note"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "company": {
            "type": "string"
          },
          "phone": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "owner": {
            "type": "string"
          },
          "status": {
            "type": "string"
          },
          "note": {
            "type": "string"
          }
        }
      }
    }
  }
}
`}],"data-import":[{path:`data-import.samples.json`,content:`{
  "fields": [
    {
      "key": "name",
      "label": "Name",
      "required": true,
      "kind": "text"
    },
    {
      "key": "email",
      "label": "Email",
      "required": true,
      "kind": "email"
    },
    {
      "key": "score",
      "label": "Score",
      "required": false,
      "kind": "number"
    }
  ],
  "csv": "name,email,score\\n\\"Ari, Lee\\",ari@example.com,92\\nCasey,not-an-email,high\\nMorgan,morgan@example.com,85\\n"
}
`},{path:`data-import.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "data-import sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "fields",
    "csv"
  ],
  "properties": {
    "fields": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "key",
          "label",
          "required",
          "kind"
        ],
        "properties": {
          "key": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "required": {
            "type": "boolean"
          },
          "kind": {
            "type": "string"
          }
        }
      }
    },
    "csv": {
      "type": "string"
    }
  }
}
`}],"data-query-workbench":[{path:`data-query-workbench.samples.json`,content:`{
  "rows": [
    {
      "id": "1",
      "code": "PRJ-0001",
      "name": "Customer dashboard 1",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "high",
      "amount": 110000,
      "createdAt": "2026-10-01",
      "dueDate": "2026-11-01",
      "channel": "Web",
      "archived": true
    },
    {
      "id": "2",
      "code": "PRJ-0002",
      "name": "Brand refresh 2",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 220000,
      "createdAt": "2026-10-02",
      "dueDate": "2026-11-02",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "3",
      "code": "PRJ-0003",
      "name": "Mobile onboarding 3",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 330000,
      "createdAt": "2026-10-03",
      "dueDate": "2026-11-03",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "4",
      "code": "PRJ-0004",
      "name": "Customer dashboard 4",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 440000,
      "createdAt": "2026-10-04",
      "dueDate": "2026-11-04",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "5",
      "code": "PRJ-0005",
      "name": "Brand refresh 5",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "high",
      "amount": 550000,
      "createdAt": "2026-10-05",
      "dueDate": "2026-11-05",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "6",
      "code": "PRJ-0006",
      "name": "Mobile onboarding 6",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 660000,
      "createdAt": "2026-10-06",
      "dueDate": "2026-11-06",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "7",
      "code": "PRJ-0007",
      "name": "Customer dashboard 7",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 770000,
      "createdAt": "2026-10-07",
      "dueDate": "2026-11-07",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "8",
      "code": "PRJ-0008",
      "name": "Brand refresh 8",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 880000,
      "createdAt": "2026-10-08",
      "dueDate": "2026-11-08",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "9",
      "code": "PRJ-0009",
      "name": "Mobile onboarding 9",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "high",
      "amount": 990000,
      "createdAt": "2026-10-09",
      "dueDate": "2026-11-09",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "10",
      "code": "PRJ-0010",
      "name": "Customer dashboard 10",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 1100000,
      "createdAt": "2026-10-10",
      "dueDate": "2026-11-10",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "11",
      "code": "PRJ-0011",
      "name": "Brand refresh 11",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 1210000,
      "createdAt": "2026-10-11",
      "dueDate": "2026-11-11",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "12",
      "code": "PRJ-0012",
      "name": "Mobile onboarding 12",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 1320000,
      "createdAt": "2026-10-12",
      "dueDate": "2026-11-12",
      "channel": "Directly",
      "archived": true
    },
    {
      "id": "13",
      "code": "PRJ-0013",
      "name": "Customer dashboard 13",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "high",
      "amount": 1430000,
      "createdAt": "2026-10-13",
      "dueDate": "2026-11-13",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "14",
      "code": "PRJ-0014",
      "name": "Brand refresh 14",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 1540000,
      "createdAt": "2026-10-14",
      "dueDate": "2026-11-14",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "15",
      "code": "PRJ-0015",
      "name": "Mobile onboarding 15",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 1650000,
      "createdAt": "2026-10-15",
      "dueDate": "2026-11-15",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "16",
      "code": "PRJ-0016",
      "name": "Customer dashboard 16",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 1760000,
      "createdAt": "2026-10-16",
      "dueDate": "2026-11-16",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "17",
      "code": "PRJ-0017",
      "name": "Brand refresh 17",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "high",
      "amount": 1870000,
      "createdAt": "2026-10-17",
      "dueDate": "2026-11-17",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "18",
      "code": "PRJ-0018",
      "name": "Mobile onboarding 18",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 1980000,
      "createdAt": "2026-10-18",
      "dueDate": "2026-11-18",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "19",
      "code": "PRJ-0019",
      "name": "Customer dashboard 19",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 2090000,
      "createdAt": "2026-10-19",
      "dueDate": "2026-11-19",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "20",
      "code": "PRJ-0020",
      "name": "Brand refresh 20",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 2200000,
      "createdAt": "2026-10-20",
      "dueDate": "2026-11-20",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "21",
      "code": "PRJ-0021",
      "name": "Mobile onboarding 21",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "high",
      "amount": 2310000,
      "createdAt": "2026-10-21",
      "dueDate": "2026-11-21",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "22",
      "code": "PRJ-0022",
      "name": "Customer dashboard 22",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 2420000,
      "createdAt": "2026-10-22",
      "dueDate": "2026-11-22",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "23",
      "code": "PRJ-0023",
      "name": "Brand refresh 23",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 2530000,
      "createdAt": "2026-10-23",
      "dueDate": "2026-11-23",
      "channel": "Partner",
      "archived": true
    },
    {
      "id": "24",
      "code": "PRJ-0024",
      "name": "Mobile onboarding 24",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 2640000,
      "createdAt": "2026-10-24",
      "dueDate": "2026-11-24",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "25",
      "code": "PRJ-0025",
      "name": "Customer dashboard 25",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "high",
      "amount": 2750000,
      "createdAt": "2026-10-25",
      "dueDate": "2026-11-25",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "26",
      "code": "PRJ-0026",
      "name": "Brand refresh 26",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 2860000,
      "createdAt": "2026-10-26",
      "dueDate": "2026-11-01",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "27",
      "code": "PRJ-0027",
      "name": "Mobile onboarding 27",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 2970000,
      "createdAt": "2026-10-01",
      "dueDate": "2026-11-02",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "28",
      "code": "PRJ-0028",
      "name": "Customer dashboard 28",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 3080000,
      "createdAt": "2026-10-02",
      "dueDate": "2026-11-03",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "29",
      "code": "PRJ-0029",
      "name": "Brand refresh 29",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "high",
      "amount": 3190000,
      "createdAt": "2026-10-03",
      "dueDate": "2026-11-04",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "30",
      "code": "PRJ-0030",
      "name": "Mobile onboarding 30",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 3300000,
      "createdAt": "2026-10-04",
      "dueDate": "2026-11-05",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "31",
      "code": "PRJ-0031",
      "name": "Customer dashboard 31",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 3410000,
      "createdAt": "2026-10-05",
      "dueDate": "2026-11-06",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "32",
      "code": "PRJ-0032",
      "name": "Brand refresh 32",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 3520000,
      "createdAt": "2026-10-06",
      "dueDate": "2026-11-07",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "33",
      "code": "PRJ-0033",
      "name": "Mobile onboarding 33",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "high",
      "amount": 3630000,
      "createdAt": "2026-10-07",
      "dueDate": "2026-11-08",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "34",
      "code": "PRJ-0034",
      "name": "Customer dashboard 34",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 3740000,
      "createdAt": "2026-10-08",
      "dueDate": "2026-11-09",
      "channel": "Web",
      "archived": true
    },
    {
      "id": "35",
      "code": "PRJ-0035",
      "name": "Brand refresh 35",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 3850000,
      "createdAt": "2026-10-09",
      "dueDate": "2026-11-10",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "36",
      "code": "PRJ-0036",
      "name": "Mobile onboarding 36",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 3960000,
      "createdAt": "2026-10-10",
      "dueDate": "2026-11-11",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "37",
      "code": "PRJ-0037",
      "name": "Customer dashboard 37",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "high",
      "amount": 4070000,
      "createdAt": "2026-10-11",
      "dueDate": "2026-11-12",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "38",
      "code": "PRJ-0038",
      "name": "Brand refresh 38",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 4180000,
      "createdAt": "2026-10-12",
      "dueDate": "2026-11-13",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "39",
      "code": "PRJ-0039",
      "name": "Mobile onboarding 39",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 4290000,
      "createdAt": "2026-10-13",
      "dueDate": "2026-11-14",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "40",
      "code": "PRJ-0040",
      "name": "Customer dashboard 40",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 4400000,
      "createdAt": "2026-10-14",
      "dueDate": "2026-11-15",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "41",
      "code": "PRJ-0041",
      "name": "Brand refresh 41",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "high",
      "amount": 4510000,
      "createdAt": "2026-10-15",
      "dueDate": "2026-11-16",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "42",
      "code": "PRJ-0042",
      "name": "Mobile onboarding 42",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 4620000,
      "createdAt": "2026-10-16",
      "dueDate": "2026-11-17",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "43",
      "code": "PRJ-0043",
      "name": "Customer dashboard 43",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 4730000,
      "createdAt": "2026-10-17",
      "dueDate": "2026-11-18",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "44",
      "code": "PRJ-0044",
      "name": "Brand refresh 44",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 4840000,
      "createdAt": "2026-10-18",
      "dueDate": "2026-11-19",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "45",
      "code": "PRJ-0045",
      "name": "Mobile onboarding 45",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "high",
      "amount": 4950000,
      "createdAt": "2026-10-19",
      "dueDate": "2026-11-20",
      "channel": "Directly",
      "archived": true
    },
    {
      "id": "46",
      "code": "PRJ-0046",
      "name": "Customer dashboard 46",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 5060000,
      "createdAt": "2026-10-20",
      "dueDate": "2026-11-21",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "47",
      "code": "PRJ-0047",
      "name": "Brand refresh 47",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 5170000,
      "createdAt": "2026-10-21",
      "dueDate": "2026-11-22",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "48",
      "code": "PRJ-0048",
      "name": "Mobile onboarding 48",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 5280000,
      "createdAt": "2026-10-22",
      "dueDate": "2026-11-23",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "49",
      "code": "PRJ-0049",
      "name": "Customer dashboard 49",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "high",
      "amount": 5390000,
      "createdAt": "2026-10-23",
      "dueDate": "2026-11-24",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "50",
      "code": "PRJ-0050",
      "name": "Brand refresh 50",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 5500000,
      "createdAt": "2026-10-24",
      "dueDate": "2026-11-25",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "51",
      "code": "PRJ-0051",
      "name": "Mobile onboarding 51",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 5610000,
      "createdAt": "2026-10-25",
      "dueDate": "2026-11-01",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "52",
      "code": "PRJ-0052",
      "name": "Customer dashboard 52",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 5720000,
      "createdAt": "2026-10-26",
      "dueDate": "2026-11-02",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "53",
      "code": "PRJ-0053",
      "name": "Brand refresh 53",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "high",
      "amount": 5830000,
      "createdAt": "2026-10-01",
      "dueDate": "2026-11-03",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "54",
      "code": "PRJ-0054",
      "name": "Mobile onboarding 54",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 5940000,
      "createdAt": "2026-10-02",
      "dueDate": "2026-11-04",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "55",
      "code": "PRJ-0055",
      "name": "Customer dashboard 55",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 6050000,
      "createdAt": "2026-10-03",
      "dueDate": "2026-11-05",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "56",
      "code": "PRJ-0056",
      "name": "Brand refresh 56",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 6160000,
      "createdAt": "2026-10-04",
      "dueDate": "2026-11-06",
      "channel": "Partner",
      "archived": true
    },
    {
      "id": "57",
      "code": "PRJ-0057",
      "name": "Mobile onboarding 57",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "high",
      "amount": 6270000,
      "createdAt": "2026-10-05",
      "dueDate": "2026-11-07",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "58",
      "code": "PRJ-0058",
      "name": "Customer dashboard 58",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 6380000,
      "createdAt": "2026-10-06",
      "dueDate": "2026-11-08",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "59",
      "code": "PRJ-0059",
      "name": "Brand refresh 59",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 6490000,
      "createdAt": "2026-10-07",
      "dueDate": "2026-11-09",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "60",
      "code": "PRJ-0060",
      "name": "Mobile onboarding 60",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 6600000,
      "createdAt": "2026-10-08",
      "dueDate": "2026-11-10",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "61",
      "code": "PRJ-0061",
      "name": "Customer dashboard 61",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "high",
      "amount": 6710000,
      "createdAt": "2026-10-09",
      "dueDate": "2026-11-11",
      "channel": "Web",
      "archived": false
    },
    {
      "id": "62",
      "code": "PRJ-0062",
      "name": "Brand refresh 62",
      "customer": "Nova Lab",
      "owner": "Harin Seo",
      "department": "Development",
      "status": "In review",
      "priority": "normal",
      "amount": 6820000,
      "createdAt": "2026-10-10",
      "dueDate": "2026-11-12",
      "channel": "Partner",
      "archived": false
    },
    {
      "id": "63",
      "code": "PRJ-0063",
      "name": "Mobile onboarding 63",
      "customer": "Mono Works",
      "owner": "Yujin Min",
      "department": "Planning",
      "status": "Completed",
      "priority": "normal",
      "amount": 6930000,
      "createdAt": "2026-10-11",
      "dueDate": "2026-11-13",
      "channel": "Directly",
      "archived": false
    },
    {
      "id": "64",
      "code": "PRJ-0064",
      "name": "Customer dashboard 64",
      "customer": "Acme Studio",
      "owner": "Jiwoo Kim",
      "department": "Design",
      "status": "In progress",
      "priority": "normal",
      "amount": 7040000,
      "createdAt": "2026-10-12",
      "dueDate": "2026-11-14",
      "channel": "Web",
      "archived": false
    }
  ]
}
`},{path:`data-query-workbench.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "data-query-workbench sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "rows"
  ],
  "properties": {
    "rows": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "code",
          "name",
          "customer",
          "owner",
          "department",
          "status",
          "priority",
          "amount",
          "createdAt",
          "dueDate",
          "channel",
          "archived"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "code": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "customer": {
            "type": "string"
          },
          "owner": {
            "type": "string"
          },
          "department": {
            "type": "string"
          },
          "status": {
            "type": "string"
          },
          "priority": {
            "type": "string"
          },
          "amount": {
            "type": "integer"
          },
          "createdAt": {
            "type": "string"
          },
          "dueDate": {
            "type": "string"
          },
          "channel": {
            "type": "string"
          },
          "archived": {
            "type": "boolean"
          }
        }
      }
    }
  }
}
`}],"file-manager":[{path:`file-manager.samples.json`,content:`{
  "accept": [
    "image/png",
    "image/jpeg",
    "image/webp",
    "application/pdf",
    "text/plain"
  ]
}
`},{path:`file-manager.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "file-manager sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "accept"
  ],
  "properties": {
    "accept": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  }
}
`}],"log-viewer":[{path:`log-viewer.samples.json`,content:`{
  "entries": [
    {
      "id": "log-1",
      "time": "2026-11-11 09:00:00",
      "level": "info",
      "service": "api",
      "message": "Request completed successfully",
      "details": "request_id=preview-1\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-2",
      "time": "2026-11-11 09:00:30",
      "level": "debug",
      "service": "worker",
      "message": "Cache lookup completed",
      "details": "request_id=preview-2\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-3",
      "time": "2026-11-11 09:01:00",
      "level": "info",
      "service": "database",
      "message": "Background task accepted",
      "details": "request_id=preview-3\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-4",
      "time": "2026-11-11 09:01:30",
      "level": "warn",
      "service": "api",
      "message": "Queue latency above threshold",
      "details": "request_id=preview-4\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-5",
      "time": "2026-11-11 09:02:00",
      "level": "info",
      "service": "worker",
      "message": "Health probe completed",
      "details": "request_id=preview-5\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-6",
      "time": "2026-11-11 09:02:30",
      "level": "error",
      "service": "database",
      "message": "Upstream request timed out",
      "details": "request_id=preview-6\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-7",
      "time": "2026-11-11 09:03:00",
      "level": "info",
      "service": "api",
      "message": "Connection pool checked",
      "details": "request_id=preview-7\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-8",
      "time": "2026-11-11 09:03:30",
      "level": "info",
      "service": "worker",
      "message": "Preview text: <script>alert(1)<\/script>",
      "details": "request_id=preview-8\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-9",
      "time": "2026-11-11 09:04:00",
      "level": "info",
      "service": "database",
      "message": "Request completed successfully",
      "details": "request_id=preview-9\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-10",
      "time": "2026-11-11 09:04:30",
      "level": "debug",
      "service": "api",
      "message": "Cache lookup completed",
      "details": "request_id=preview-10\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-11",
      "time": "2026-11-11 09:05:00",
      "level": "info",
      "service": "worker",
      "message": "Background task accepted",
      "details": "request_id=preview-11\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-12",
      "time": "2026-11-11 09:05:30",
      "level": "warn",
      "service": "database",
      "message": "Queue latency above threshold",
      "details": "request_id=preview-12\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-13",
      "time": "2026-11-11 09:06:00",
      "level": "info",
      "service": "api",
      "message": "Health probe completed",
      "details": "request_id=preview-13\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-14",
      "time": "2026-11-11 09:06:30",
      "level": "error",
      "service": "worker",
      "message": "Upstream request timed out",
      "details": "request_id=preview-14\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-15",
      "time": "2026-11-11 09:07:00",
      "level": "info",
      "service": "database",
      "message": "Connection pool checked",
      "details": "request_id=preview-15\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-16",
      "time": "2026-11-11 09:07:30",
      "level": "info",
      "service": "api",
      "message": "Preview text: <script>alert(1)<\/script>",
      "details": "request_id=preview-16\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-17",
      "time": "2026-11-11 09:08:00",
      "level": "info",
      "service": "worker",
      "message": "Request completed successfully",
      "details": "request_id=preview-17\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-18",
      "time": "2026-11-11 09:08:30",
      "level": "debug",
      "service": "database",
      "message": "Cache lookup completed",
      "details": "request_id=preview-18\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-19",
      "time": "2026-11-11 09:09:00",
      "level": "info",
      "service": "api",
      "message": "Background task accepted",
      "details": "request_id=preview-19\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-20",
      "time": "2026-11-11 09:09:30",
      "level": "warn",
      "service": "worker",
      "message": "Queue latency above threshold",
      "details": "request_id=preview-20\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-21",
      "time": "2026-11-11 09:10:00",
      "level": "info",
      "service": "database",
      "message": "Health probe completed",
      "details": "request_id=preview-21\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-22",
      "time": "2026-11-11 09:10:30",
      "level": "error",
      "service": "api",
      "message": "Upstream request timed out",
      "details": "request_id=preview-22\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-23",
      "time": "2026-11-11 09:11:00",
      "level": "info",
      "service": "worker",
      "message": "Connection pool checked",
      "details": "request_id=preview-23\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-24",
      "time": "2026-11-11 09:11:30",
      "level": "info",
      "service": "database",
      "message": "Preview text: <script>alert(1)<\/script>",
      "details": "request_id=preview-24\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-25",
      "time": "2026-11-11 09:12:00",
      "level": "info",
      "service": "api",
      "message": "Request completed successfully",
      "details": "request_id=preview-25\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-26",
      "time": "2026-11-11 09:12:30",
      "level": "debug",
      "service": "worker",
      "message": "Cache lookup completed",
      "details": "request_id=preview-26\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-27",
      "time": "2026-11-11 09:13:00",
      "level": "info",
      "service": "database",
      "message": "Background task accepted",
      "details": "request_id=preview-27\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-28",
      "time": "2026-11-11 09:13:30",
      "level": "warn",
      "service": "api",
      "message": "Queue latency above threshold",
      "details": "request_id=preview-28\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-29",
      "time": "2026-11-11 09:14:00",
      "level": "info",
      "service": "worker",
      "message": "Health probe completed",
      "details": "request_id=preview-29\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-30",
      "time": "2026-11-11 09:14:30",
      "level": "error",
      "service": "database",
      "message": "Upstream request timed out",
      "details": "request_id=preview-30\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-31",
      "time": "2026-11-11 09:15:00",
      "level": "info",
      "service": "api",
      "message": "Connection pool checked",
      "details": "request_id=preview-31\\nregion=ap-northeast-2\\nsource=sample-data"
    },
    {
      "id": "log-32",
      "time": "2026-11-11 09:15:30",
      "level": "info",
      "service": "worker",
      "message": "Preview text: <script>alert(1)<\/script>",
      "details": "request_id=preview-32\\nregion=ap-northeast-2\\nsource=sample-data"
    }
  ]
}
`},{path:`log-viewer.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "log-viewer sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "entries"
  ],
  "properties": {
    "entries": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "time",
          "level",
          "service",
          "message",
          "details"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "time": {
            "type": "string"
          },
          "level": {
            "type": "string",
            "enum": [
              "debug",
              "info",
              "warn",
              "error"
            ]
          },
          "service": {
            "type": "string"
          },
          "message": {
            "type": "string"
          },
          "details": {
            "type": "string"
          }
        }
      }
    }
  }
}
`}],"notification-center":[{path:`notification-center.samples.json`,content:`{
  "items": [
    {
      "id": "n1",
      "title": "A new teammate joined",
      "body": "A design team invitation was accepted. Check your team list.",
      "date": "2026-11-11 09:00",
      "read": false,
      "category": "team"
    },
    {
      "id": "n2",
      "title": "Your monthly invoice is ready",
      "body": "Your Pro plan invoice is available.",
      "date": "2026-11-10 16:30",
      "read": false,
      "category": "billing"
    },
    {
      "id": "n3",
      "title": "Project review requested",
      "body": "Feedback on the new screen is requested.",
      "date": "2026-11-10 11:20",
      "read": false,
      "category": "team"
    },
    {
      "id": "n4",
      "title": "Service update",
      "body": "Search and file previews have been improved.",
      "date": "2026-11-09 14:00",
      "read": true,
      "category": "system"
    },
    {
      "id": "n5",
      "title": "Payment completed",
      "body": "Payment for this billing period has been completed.",
      "date": "2026-11-01 08:00",
      "read": true,
      "category": "billing"
    },
    {
      "id": "n6",
      "title": "Team settings changed",
      "body": "Review your workspace notification settings.",
      "date": "2026-10-31 10:00",
      "read": true,
      "category": "system"
    }
  ]
}
`},{path:`notification-center.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "notification-center sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "items"
  ],
  "properties": {
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "title",
          "body",
          "date",
          "read",
          "category"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "title": {
            "type": "string"
          },
          "body": {
            "type": "string"
          },
          "date": {
            "type": "string"
          },
          "read": {
            "type": "boolean"
          },
          "category": {
            "type": "string",
            "enum": [
              "system",
              "team",
              "billing"
            ]
          }
        }
      }
    }
  }
}
`}],"overview-dashboard":[{path:`overview-dashboard.samples.json`,content:`{
  "series1": [
    12,
    18,
    14,
    24,
    19,
    32,
    28
  ],
  "activities": [
    {
      "id": "1",
      "title": "Review posted.",
      "description": "Design team · Dashboard",
      "time": "Just now"
    }
  ],
  "metrics": [
    {
      "id": "projects",
      "label": "Active projects",
      "baseValue": 12,
      "scale": true,
      "suffix": "",
      "change": "+2 vs. previous period"
    },
    {
      "id": "members",
      "label": "Active teammates",
      "baseValue": 8,
      "scale": false,
      "suffix": " people",
      "change": ""
    }
  ]
}
`},{path:`overview-dashboard.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "overview-dashboard sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "series1",
    "activities",
    "metrics"
  ],
  "properties": {
    "series1": {
      "type": "array",
      "items": {
        "type": "integer"
      }
    },
    "activities": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "title",
          "description",
          "time"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "title": {
            "type": "string"
          },
          "description": {
            "type": "string"
          },
          "time": {
            "type": "string"
          }
        }
      }
    },
    "metrics": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "baseValue",
          "scale",
          "suffix",
          "change"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "baseValue": {
            "type": "integer"
          },
          "scale": {
            "type": "boolean"
          },
          "suffix": {
            "type": "string"
          },
          "change": {
            "type": "string"
          }
        }
      }
    }
  }
}
`}],"profile-settings":[{path:`profile-settings.samples.json`,content:`{
  "initialValue": {
    "name": "Design team",
    "email": "team@example.com",
    "bio": "We build great products together."
  }
}
`},{path:`profile-settings.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "profile-settings sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "initialValue"
  ],
  "properties": {
    "initialValue": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "name",
        "email",
        "bio"
      ],
      "properties": {
        "name": {
          "type": "string"
        },
        "email": {
          "type": "string"
        },
        "bio": {
          "type": "string"
        }
      }
    }
  }
}
`}],"project-list":[{path:`project-list.samples.json`,content:`{
  "initial": [
    {
      "id": "1",
      "name": "Example project 1",
      "status": "In progress",
      "owner": "Design team",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "2",
      "name": "Example project 2",
      "status": "In progress",
      "owner": "Design team",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "3",
      "name": "Example project 3",
      "status": "In progress",
      "owner": "Design team",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "4",
      "name": "Example project 4",
      "status": "In progress",
      "owner": "Design team",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "5",
      "name": "Example project 5",
      "status": "In progress",
      "owner": "Design team",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "6",
      "name": "Example project 6",
      "status": "In progress",
      "owner": "Design team",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "7",
      "name": "Example project 7",
      "status": "In progress",
      "owner": "Design team",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "8",
      "name": "Example project 8",
      "status": "In progress",
      "owner": "Design team",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "9",
      "name": "Example project 9",
      "status": "In progress",
      "owner": "Design team",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "10",
      "name": "Example project 10",
      "status": "In progress",
      "owner": "Design team",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "11",
      "name": "Example project 11",
      "status": "In progress",
      "owner": "Design team",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "12",
      "name": "Example project 12",
      "status": "In progress",
      "owner": "Design team",
      "email": "team@example.com",
      "note": ""
    }
  ]
}
`},{path:`project-list.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "project-list sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "initial"
  ],
  "properties": {
    "initial": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "status",
          "owner",
          "email",
          "note"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "status": {
            "type": "string"
          },
          "owner": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "note": {
            "type": "string"
          }
        }
      }
    }
  }
}
`}],"server-monitor":[{path:`server-monitor.samples.json`,content:`{
  "servers": [
    {
      "id": "srv-api-01",
      "name": "API production",
      "region": "ap-northeast-2",
      "status": "online",
      "cpu": 35,
      "memory": 62,
      "disk": 43,
      "updatedAt": "2026-11-11T09:00:00Z",
      "series": [
        {
          "time": "09:00",
          "cpu": 25,
          "memory": 57
        },
        {
          "time": "09:02",
          "cpu": 26.4,
          "memory": 57.7
        },
        {
          "time": "09:04",
          "cpu": 27.8,
          "memory": 58.4
        },
        {
          "time": "09:06",
          "cpu": 29.2,
          "memory": 59.1
        },
        {
          "time": "09:08",
          "cpu": 30.6,
          "memory": 59.8
        },
        {
          "time": "09:10",
          "cpu": 32,
          "memory": 60.5
        },
        {
          "time": "09:12",
          "cpu": 33.4,
          "memory": 61.2
        },
        {
          "time": "09:14",
          "cpu": 34.8,
          "memory": 61.9
        }
      ]
    },
    {
      "id": "srv-worker-01",
      "name": "Background worker",
      "region": "ap-northeast-2",
      "status": "degraded",
      "cpu": 94,
      "memory": 88,
      "disk": 91,
      "updatedAt": "2026-11-11T09:00:00Z",
      "series": [
        {
          "time": "09:00",
          "cpu": 70,
          "memory": 70
        },
        {
          "time": "09:02",
          "cpu": 73.4,
          "memory": 72.5
        },
        {
          "time": "09:04",
          "cpu": 76.8,
          "memory": 75
        },
        {
          "time": "09:06",
          "cpu": 80.2,
          "memory": 77.5
        },
        {
          "time": "09:08",
          "cpu": 83.6,
          "memory": 80
        },
        {
          "time": "09:10",
          "cpu": 87,
          "memory": 82.5
        },
        {
          "time": "09:12",
          "cpu": 90.4,
          "memory": 85
        },
        {
          "time": "09:14",
          "cpu": 93.8,
          "memory": 87.5
        }
      ]
    },
    {
      "id": "srv-backup-01",
      "name": "Backup replica",
      "region": "ap-northeast-1",
      "status": "offline",
      "cpu": null,
      "memory": null,
      "disk": null,
      "updatedAt": "2026-11-11T08:42:00Z",
      "series": []
    }
  ]
}
`},{path:`server-monitor.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "server-monitor sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "servers"
  ],
  "properties": {
    "servers": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "region",
          "status",
          "cpu",
          "memory",
          "disk",
          "updatedAt",
          "series"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "region": {
            "type": "string"
          },
          "status": {
            "type": "string",
            "enum": [
              "online",
              "degraded",
              "offline"
            ]
          },
          "cpu": {
            "type": [
              "number",
              "null"
            ]
          },
          "memory": {
            "type": [
              "number",
              "null"
            ]
          },
          "disk": {
            "type": [
              "number",
              "null"
            ]
          },
          "updatedAt": {
            "type": "string"
          },
          "series": {
            "type": "array",
            "items": {
              "type": "object",
              "additionalProperties": false,
              "required": [
                "time",
                "cpu",
                "memory"
              ],
              "properties": {
                "time": {
                  "type": "string"
                },
                "cpu": {
                  "type": "number"
                },
                "memory": {
                  "type": "number"
                }
              }
            }
          }
        }
      }
    }
  }
}
`}],"sidebar-layout":[{path:`sidebar-layout.samples.json`,content:`{
  "brand": "Our service",
  "workspaceName": "Design team",
  "navigation": [
    {
      "id": "projects",
      "label": "Project",
      "icon": "Folder",
      "badge": 12
    },
    {
      "id": "customers",
      "label": "Customer",
      "icon": "Users",
      "badge": 0
    },
    {
      "id": "settings",
      "label": "Settings",
      "icon": "Settings2",
      "badge": 0
    }
  ],
  "groups": {
    "work": {
      "id": "work",
      "label": "Work"
    },
    "workspace": {
      "id": "workspace",
      "label": "Workspace"
    },
    "manage": {
      "id": "manage",
      "label": "Work management"
    }
  }
}
`},{path:`sidebar-layout.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Sidebar sample navigation",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "brand",
    "workspaceName",
    "navigation",
    "groups"
  ],
  "properties": {
    "brand": {
      "type": "string"
    },
    "workspaceName": {
      "type": "string"
    },
    "navigation": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "icon",
          "badge"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "icon": {
            "type": "string"
          },
          "badge": {
            "type": "integer"
          }
        }
      }
    },
    "groups": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "work",
        "workspace",
        "manage"
      ],
      "properties": {
        "work": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "id",
            "label"
          ],
          "properties": {
            "id": {
              "type": "string"
            },
            "label": {
              "type": "string"
            }
          }
        },
        "workspace": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "id",
            "label"
          ],
          "properties": {
            "id": {
              "type": "string"
            },
            "label": {
              "type": "string"
            }
          }
        },
        "manage": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "id",
            "label"
          ],
          "properties": {
            "id": {
              "type": "string"
            },
            "label": {
              "type": "string"
            }
          }
        }
      }
    }
  }
}
`}],"subscription-billing":[{path:`subscription-billing.samples.json`,content:`{
  "currentPlanId": "pro",
  "plans": [
    {
      "id": "starter",
      "name": "Starter",
      "price": "Free",
      "description": "A personal workspace for your next idea",
      "features": [
        "3 projects",
        "1 member",
        "Basic support"
      ]
    },
    {
      "id": "pro",
      "name": "Pro",
      "price": "KRW 29,000 / month",
      "description": "A workspace for teams building together",
      "features": [
        "30 projects",
        "10 members",
        "Priority support"
      ]
    },
    {
      "id": "business",
      "name": "Business",
      "price": "KRW 99,000 / month",
      "description": "Manage operations across multiple teams",
      "features": [
        "100 projects",
        "50 members",
        "Operations support"
      ]
    }
  ],
  "usage": [
    {
      "id": "projects",
      "label": "Project",
      "used": 18,
      "limit": 30,
      "unit": " items"
    },
    {
      "id": "members",
      "label": "Team member",
      "used": 7,
      "limit": 10,
      "unit": " people"
    }
  ],
  "invoices": [
    {
      "id": "INV-2026-1101",
      "date": "2026-11-01",
      "amount": "₩29,000",
      "status": "paid"
    },
    {
      "id": "INV-2026-1001",
      "date": "2026-10-01",
      "amount": "₩29,000",
      "status": "paid"
    },
    {
      "id": "INV-2026-0901",
      "date": "2026-09-01",
      "amount": "₩29,000",
      "status": "void"
    }
  ]
}
`},{path:`subscription-billing.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "subscription-billing sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "currentPlanId",
    "plans",
    "usage",
    "invoices"
  ],
  "properties": {
    "currentPlanId": {
      "type": "string"
    },
    "plans": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "price",
          "description",
          "features"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "price": {
            "type": "string"
          },
          "description": {
            "type": "string"
          },
          "features": {
            "type": "array",
            "items": {
              "type": "string"
            }
          }
        }
      }
    },
    "usage": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "label",
          "used",
          "limit",
          "unit"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "label": {
            "type": "string"
          },
          "used": {
            "type": "number"
          },
          "limit": {
            "type": "number"
          },
          "unit": {
            "type": "string"
          }
        }
      }
    },
    "invoices": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "date",
          "amount",
          "status"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "date": {
            "type": "string"
          },
          "amount": {
            "type": "string"
          },
          "status": {
            "type": "string",
            "enum": [
              "paid",
              "open",
              "void"
            ]
          }
        }
      }
    }
  }
}
`}],"team-management":[{path:`team-management.samples.json`,content:`{
  "initial": [
    {
      "id": "self",
      "name": "Jiwoo Kim",
      "email": "jiwoo@example.com",
      "role": "admin",
      "status": "active"
    },
    {
      "id": "editor",
      "name": "Harin Seo",
      "email": "harin@example.com",
      "role": "editor",
      "status": "active"
    }
  ]
}
`},{path:`team-management.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "team-management sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "initial"
  ],
  "properties": {
    "initial": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": [
          "id",
          "name",
          "email",
          "role",
          "status"
        ],
        "properties": {
          "id": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "email": {
            "type": "string"
          },
          "role": {
            "type": "string"
          },
          "status": {
            "type": "string"
          }
        }
      }
    }
  }
}
`}],"workspace-settings":[{path:`workspace-settings.samples.json`,content:`{
  "initialValue": {
    "name": "Acme Studio",
    "slug": "acme-studio",
    "contactEmail": "hello@example.com",
    "locale": "ko",
    "timeZone": "Asia/Seoul",
    "emailNotifications": true,
    "weeklyDigest": false,
    "securityAlerts": true,
    "visibility": "private",
    "sessionMinutes": 60
  }
}
`},{path:`workspace-settings.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "workspace-settings sample data",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "initialValue"
  ],
  "properties": {
    "initialValue": {
      "type": "object",
      "additionalProperties": false,
      "required": [
        "name",
        "slug",
        "contactEmail",
        "locale",
        "timeZone",
        "emailNotifications",
        "weeklyDigest",
        "securityAlerts",
        "visibility",
        "sessionMinutes"
      ],
      "properties": {
        "name": {
          "type": "string"
        },
        "slug": {
          "type": "string"
        },
        "contactEmail": {
          "type": "string"
        },
        "locale": {
          "type": "string"
        },
        "timeZone": {
          "type": "string"
        },
        "emailNotifications": {
          "type": "boolean"
        },
        "weeklyDigest": {
          "type": "boolean"
        },
        "securityAlerts": {
          "type": "boolean"
        },
        "visibility": {
          "type": "string"
        },
        "sessionMinutes": {
          "type": "integer"
        }
      }
    }
  }
}
`}]};function E(e,t){return!T[e]||!t.includes(`sampleData.`)||t.includes(`import sampleData from`)?t:t.replace(`"use client"`,`"use client"

import sampleData from "./`+T[e][0].path+`"`)}function D(e,t){return[{path:`Example.tsx`,content:t},...t.includes(`sampleData.`)?T[e]??[]:[]]}function O(e,t=!1,n=!0){return`"use client"

import { useState } from 'react'
${t?``:`import { Checkbox } from '@/components/ui/checkbox'
`}import { SaasDataQueryWorkbench, type SaasQueryRecord } from '@/components/saas-ui-lab/data-query-workbench'

const rows:SaasQueryRecord[]=structuredClone(sampleData.rows) as SaasQueryRecord[]

export default function Example() {
  const [items] = useState(rows)
  const [fail,setFail] = useState(false)
  return <div className="grid gap-4">${t?``:`<label className="flex items-center gap-2"><Checkbox checked={fail} onCheckedChange={checked => setFail(checked === true)}/>Simulated query failure</label>`}<SaasDataQueryWorkbench
    title={${JSON.stringify(e.title)}}
    items={items}
    currentOwner="Jiwoo Kim"
    layout="${e.layout}"
    showFilters={${!t}}
    stickyHeader
    tableHeight={${t?340:420}}
    pageSize={${t?30:e.pageSize}}
    ${n?``:`initialColumns={['code','name','customer','owner','status','createdAt']}`}
    onSearch={async query=>{
      // Await your API here, using query as the request criteria.
      // Then replace items with the received records. The supplied records
      // are filtered/sorted/paged on the client; server paging needs an adapter.
      if(fail){setFail(false);throw Error('Example query failure. Existing results and input are preserved.')}
      await Promise.resolve()
      console.info('Applied query',query)
    }}
    // Optional onExport(rows,query) connects a server export.
    // Otherwise the block downloads a UTF-8/BOM CSV of visible columns.
    // Connect onDirtyChange to your router's departure guard.
  /></div>
}
`}var k=(...e)=>E(`data-query-workbench`,O(...e));export{S as a,w as i,E as n,b as o,D as r,k as t};