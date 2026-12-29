import{Cn as e,Tn as t,Vn as n,Xt as m,Yn as i,Zn as a,a as l,i as d,kn as c,o,qn as u,s,tt as f}from"./index-DTJ1r7q-.js";import{i as p,r}from"./AiHandoffPanel-Dl2O4re1.js";import{n as h}from"./site-url-DVLJJOk2.js";import{n as g}from"./public-registry-womVRUpq.js";var _=a(n(),1),v=m();function y({files:t,selectedLabel:n,onCopy:m,archiveName:a}){let[l,d]=_.useState(!0),o=n?t[0].path:`QuickSettingsExample.tsx`,s=a??o.replace(/\.tsx$/,`.zip`),p=n??`빠른 설정 연습`,r=l?`npm.cmd`:`npm`;function g(e,t){return v.jsxs(`div`,{className:`example-beginner-command`,children:[v.jsx(`pre`,{tabIndex:0,"aria-label":i(e),children:v.jsx(`code`,{children:t})}),v.jsxs(f,{type:`button`,variant:`outline`,onClick:()=>void m(t),children:[i(e),u(` 복사`)]})]})}return v.jsxs(`section`,{className:`example-beginner`,"aria-label":i(`초급자 시작 안내`),children:[v.jsxs(`div`,{className:`example-beginner-intro`,children:[v.jsx(`strong`,{children:u(`파일을 하나씩 옮기지 않고 먼저 실행해 보세요.`)}),v.jsxs(`p`,{children:[i(n?v.jsxs(v.Fragment,{children:[u(`현재 선택한 `),v.jsx(`strong`,{children:i(p)}),u(` 화면과 필요한 UI·스타일·설정을 모두 담았습니다.`)]}):`처음이라면 빠른 설정 연습 프로젝트로 먼저 화면을 띄워 보세요. 이 블록을 적용할 때는 ‘기존 프로젝트에 넣기’를 선택하세요.`),i(` `),u(`Node.js를 준비한 뒤 ZIP을 풀고 두 명령을 차례로 실행하면 됩니다.`)]}),v.jsx(f,{asChild:!0,children:v.jsxs(`a`,{href:h(`starters/`+s),download:s,children:[v.jsx(e,{"aria-hidden":`true`}),u(`시작 프로젝트 ZIP 받기`)]})}),v.jsx(`small`,{children:u(`포함: 선택 TSX·공통 파일·기본 UI·테마·설정·한국어 README·MIT 라이선스·출처`)}),v.jsx(`small`,{children:u(`ZIP은 예제의 기본 설정입니다. 조합 패널에서 바꾼 색상·문구·간격은 포함되지 않습니다.`)})]}),v.jsxs(`div`,{className:`example-beginner-platform`,role:`group`,"aria-label":i(`사용 중인 운영체제`),children:[v.jsx(f,{type:`button`,variant:l?`default`:`outline`,"aria-pressed":l,onClick:()=>d(!0),children:`Windows`}),v.jsx(f,{type:`button`,variant:l?`outline`:`default`,"aria-pressed":!l,onClick:()=>d(!1),children:`macOS / Linux`})]}),v.jsxs(`ol`,{children:[v.jsxs(`li`,{children:[v.jsx(`h4`,{children:u(`1. 실행 도구를 한 번 준비하세요`)}),v.jsxs(`p`,{children:[v.jsx(`a`,{href:`https://nodejs.org/en/download`,target:`_blank`,rel:`noreferrer`,children:u(`Node.js 공식 다운로드`)}),u(`에서 24.x LTS를 설치하세요. 이미 설치했다면 아래 명령으로 확인합니다. 이 프로젝트는 24.x에서 검증하며 22.13 이상을 사용합니다.`)]}),i(g(`Node 버전 확인 명령`,`node --version`)),v.jsxs(`p`,{className:`example-beginner-success`,children:[v.jsx(c,{"aria-hidden":`true`}),u(`v24로 시작하는 버전이 보이면 검증한 환경입니다. 설치 후에도 찾지 못하면 터미널을 닫았다 다시 여세요.`)]}),v.jsxs(`p`,{children:[u(`코드를 수정할 편집기가 없다면`),i(` `),v.jsx(`a`,{href:`https://code.visualstudio.com/`,target:`_blank`,rel:`noreferrer`,children:`VS Code`}),u(`를 설치하세요.`)]})]}),v.jsxs(`li`,{children:[v.jsx(`h4`,{children:u(`2. ZIP 전체를 풀고 프로젝트 폴더를 여세요`)}),v.jsxs(`p`,{children:[u(`위 ZIP을 다운로드해 `),v.jsx(`strong`,{children:u(`압축을 완전히 해제`)}),u(`합니다. VS Code에서 `),v.jsx(`strong`,{children:u(`파일 → 폴더 열기`)}),u(`를 눌러`),i(` `),v.jsx(`code`,{children:`package.json`}),u(`이 보이는 폴더를 선택하세요. ZIP 안의 파일을 직접 편집하지 않습니다.`)]}),v.jsxs(`p`,{children:[u(`성공 확인: 왼쪽 파일 목록에 `),v.jsx(`code`,{children:`package.json`}),`·`,v.jsx(`code`,{children:`src`}),`·`,v.jsx(`code`,{children:`vite.config.ts`}),u(`가 함께 보입니다.`)]})]}),v.jsxs(`li`,{children:[v.jsx(`h4`,{children:u(`3. 필요한 파일을 설치하세요`)}),v.jsxs(`p`,{children:[u(`VS Code의 `),v.jsx(`strong`,{children:u(`터미널 → 새 터미널`)}),u(`을 선택한 뒤 아래 한 줄을 실행하고 완료될 때까지 기다리세요. 처음 설치할 때는 인터넷이 필요합니다.`)]}),i(g(`설치 명령`,r+` install`)),v.jsxs(`p`,{className:`example-beginner-success`,children:[v.jsx(c,{"aria-hidden":`true`}),u(`설치가 끝나고 다시 입력할 수 있는 줄이 나오면 다음 단계로 진행합니다.`)]})]}),v.jsxs(`li`,{children:[v.jsx(`h4`,{children:u(`4. 개발 서버를 켜고 화면을 여세요`)}),i(g(`실행 명령`,r+` run dev`)),v.jsxs(`p`,{children:[u(`터미널의 `),v.jsx(`strong`,{children:`Local:`}),u(` 옆에 표시된 주소를 브라우저에서 엽니다. 기본은 `),v.jsx(`code`,{children:`http://127.0.0.1:5173`}),u(`이고, 이미 사용 중이면 다른 번호가 표시됩니다. 이 터미널은 열어 두세요. 종료할 때는`),i(` `),v.jsx(`code`,{children:`Ctrl+C`}),u(`를 누릅니다.`)]}),v.jsxs(`p`,{className:`example-beginner-success`,children:[v.jsx(c,{"aria-hidden":`true`}),v.jsx(`strong`,{children:i(p)}),u(` 제목과 예제 화면이 보이면 실행 성공입니다.`)]})]}),v.jsxs(`li`,{children:[v.jsx(`h4`,{children:u(`5. 제목 한 줄을 바꿔 보세요`)}),v.jsxs(`p`,{children:[v.jsx(`code`,{children:`src/App.tsx`}),u(`를 열어 `),v.jsx(`code`,{children:`const pageTitle =`}),u(`을 찾으세요. 따옴표 안의 글자만 `),v.jsx(`strong`,{children:u(`내 프로젝트`)}),u(`로 바꾸고 저장합니다. Windows는 `),v.jsx(`code`,{children:`Ctrl+S`}),u(`, macOS는`),i(` `),v.jsx(`code`,{children:`Command+S`}),u(`입니다.`)]}),v.jsxs(`p`,{className:`example-beginner-success`,children:[v.jsx(c,{"aria-hidden":`true`}),u(`브라우저의 큰 제목이 ‘내 프로젝트’로 바뀌면 첫 수정까지 완료입니다.`)]})]}),v.jsxs(`li`,{children:[v.jsx(`h4`,{children:u(`6. 이제 선택한 예제를 수정하세요`)}),v.jsxs(`p`,{children:[u(`시작 프로젝트의`),i(` `),v.jsxs(`code`,{children:[`src/components/examples/selected-example/`,o]}),u(`가 선택 예제의 코드입니다. 같은 폴더의 공통 구현·화면 틀·CSS·JSON은 함께 유지하세요. 처음에는 제목과 설명 같은 작은 부분부터 바꿔 보세요.`)]}),v.jsxs(`p`,{children:[u(`실제 저장·로그인 같은 동작은 예제의 ‘서비스 데이터 연결’ 안내에 따라 연결합니다. 다른 프로젝트로 옮길 준비가 되면 위의`),i(` `),v.jsx(`strong`,{children:u(`기존 프로젝트에 넣기`)}),u(` 탭을 사용하세요.`)]})]})]}),v.jsxs(`p`,{children:[u(`디자인은 `),v.jsx(`code`,{children:`src/theme.css`}),u(`, 화면 구성과 동작은 선택 TSX에서 수정합니다. ZIP의 `),v.jsx(`code`,{children:`START-HERE.md`}),u(`에는 기본 요소부터 실제 화면까지 따라 하는 순서가 있습니다. 사용·재배포할 때는 LICENSE와 출처 고지를 함께 유지하세요.`)]}),v.jsxs(`details`,{className:`example-beginner-help`,children:[v.jsx(`summary`,{children:u(`막혔을 때 확인하세요`)}),v.jsxs(`dl`,{children:[v.jsxs(`div`,{children:[v.jsx(`dt`,{children:u(`‘node’를 찾을 수 없어요`)}),v.jsx(`dd`,{children:u(`Node.js 설치 후 VS Code와 터미널을 다시 열고 버전을 확인하세요.`)})]}),v.jsxs(`div`,{children:[v.jsx(`dt`,{children:u(`package.json을 찾을 수 없어요 / ENOENT`)}),v.jsx(`dd`,{children:u(`현재 연 폴더가 프로젝트 폴더인지 확인하세요. 한 단계 안쪽에 package.json이 있을 수 있습니다.`)})]}),v.jsxs(`div`,{children:[v.jsx(`dt`,{children:u(`npm.ps1 실행이 차단돼요`)}),v.jsx(`dd`,{children:u(`Windows에서는 안내의 npm.cmd 명령을 그대로 사용하세요. 보안 정책을 변경할 필요가 없습니다.`)})]}),v.jsxs(`div`,{children:[v.jsx(`dt`,{children:u(`빈 화면이거나 파일을 찾을 수 없어요`)}),v.jsx(`dd`,{children:u(`압축 전체를 풀었는지 확인하고 설치가 끝난 뒤 개발 서버를 실행하세요. 터미널의 Local 주소로 열고, 처음에는 파일명과 폴더 위치를 바꾸지 마세요.`)})]})]})]}),v.jsxs(`details`,{className:`example-beginner-help`,children:[v.jsx(`summary`,{children:u(`처음 보는 용어`)}),v.jsxs(`dl`,{children:[v.jsxs(`div`,{children:[v.jsx(`dt`,{children:`TSX`}),v.jsx(`dd`,{children:u(`화면의 모양과 버튼 동작을 작성하는 React 코드 파일입니다.`)})]}),v.jsxs(`div`,{children:[v.jsx(`dt`,{children:u(`공통 구현 / 공통 화면 틀`)}),v.jsx(`dd`,{children:u(`여러 예제가 함께 쓰는 동작과 바깥 배치입니다. 선택 TSX가 내부에서 불러오므로 페이지에서 다시 감싸지 않습니다.`)})]}),v.jsxs(`div`,{children:[v.jsx(`dt`,{children:`CSS / JSON / props`}),v.jsx(`dd`,{children:u(`CSS는 모양과 간격, JSON은 예시 데이터입니다. props는 화면에 전달하는 설정값입니다.`)})]})]})]})]})}function b({files:e,installCommand:t,showQuickStart:n=!0,selectedLabel:m,onCopy:a}){let c=_.useId(),p=function(e){if(!e.length)throw Error(`예제 파일이 없습니다.`);let t=`src/components/examples/selected-example`,n=e[0],m=e.filter(e=>e.path.endsWith(`.css`)),i=e.filter(e=>/\.[jt]sx?$/.test(e.path)),a=m.map(e=>({path:e.path,importers:i.filter(t=>[...t.content.matchAll(/import\s*(?:[^"'\n]*from\s*)?["'](\.[^"']+\.css)["']/g)].some(t=>t[1]===`./`+e.path)).map(e=>e.path)})),l=`"use client"

import SelectedExample from "@/components/examples/selected-example/`+n.path.replace(/\.[jt]sx?$/,``)+`"
`+a.filter(e=>!e.importers.length).map(e=>`import "@/components/examples/selected-example/`+e.path+`"
`).join(``)+`
export default function ExamplePage() {
  return <SelectedExample />
}
`;return{folder:t,entry:n.path,tree:t+`/
`+e.map((t,n)=>(n===e.length-1?`└─ `:`├─ `)+t.path).join(`
`),usage:l,roles:e.map(e=>({path:e.path,role:e===n?`화면에서 불러오는 선택 예제`:e.path.endsWith(`Frame.tsx`)?`공통 화면 틀 · 제목·설명·간격과 스타일 연결`:/-shared\.[jt]sx?$/.test(e.path)?`공통 구현 · 상태·검증·요청 처리`:e.path.endsWith(`.css`)?`전용 스타일 · 배치·색상·반응형`:e.path.includes(`schema`)&&e.path.endsWith(`.json`)?`선택 사항 · 샘플 데이터 구조 검증`:e.path.endsWith(`.json`)?`샘플 데이터 · 화면에 표시할 예시 값`:`실행 보조 파일 · 다른 파일에서 불러와 사용`})),styleImports:a,hasJson:e.some(e=>e.path.endsWith(`.json`)&&!e.path.includes(`schema`)),hasShared:e.some(e=>/-shared\.[jt]sx?$/.test(e.path)),frame:e.find(e=>e.path.endsWith(`Frame.tsx`))?.path}}(e);return v.jsxs(`details`,{className:`example-setup-guide`,open:!0,children:[v.jsx(`summary`,{children:u(`파일 연결과 실행 방법`)}),v.jsx(`a`,{className:`example-install-link`,href:`#learn/installation`,children:u(`설치부터 첫 실행까지 안내 보기 →`)}),v.jsxs(d,{defaultValue:n?`beginner`:`advanced`,children:[v.jsxs(o,{"aria-label":i(`설치 안내 선택`),children:[i(n)&&i(v.jsx(s,{value:`beginner`,children:u(`처음 시작`)})),v.jsx(s,{value:`advanced`,children:u(`기존 프로젝트에 넣기`)})]}),i(n)&&i(v.jsx(l,{value:`beginner`,children:v.jsx(y,{files:e,selectedLabel:m,onCopy:a})})),v.jsxs(l,{value:`advanced`,children:[v.jsxs(`p`,{children:[v.jsx(`strong`,{children:i(p.entry)}),u(`를 화면에서 불러옵니다.`),i(` `),p.hasShared||p.frame?(p.hasShared&&p.frame?i(`공통 구현과 화면 틀`):p.frame?i(`공통 화면 틀`):i(`공통 구현`))+i(`은 선택한 TSX가 내부에서 연결하므로 페이지에서 따로 렌더링하지 않습니다.`):i(`아래 순서로 기본 UI와 예제 파일을 준비하세요.`)]}),v.jsxs(`div`,{className:`example-global-theme`,children:[v.jsx(`h4`,{children:u(`공통 디자인 파일을 먼저 연결하세요 · 프로젝트당 한 번`)}),v.jsx(`p`,{children:u(`공통 UI와 예제의 디자인 값은 theme.css에서 관리합니다. 메인 CSS와 같은 폴더에 저장하고 아래 import를 추가하세요. 설치 명령이 src/theme.css에 파일을 추가했다면 실제 위치에 맞게 상대 경로를 조정하세요. 이미 연결한 프로젝트에서는 다시 추가하지 않습니다.`)}),v.jsx(`a`,{href:h(`theme.css`),download:`theme.css`,children:u(`공통 theme.css 받기`)}),v.jsx(`pre`,{tabIndex:0,"aria-label":i(`공통 테마 연결`),children:v.jsx(`code`,{children:`@import "./theme.css";`})}),v.jsx(`p`,{children:u(`처음 시작하는 실행 ZIP에는 src/theme.css가 이미 연결되어 있습니다. 색상·글꼴·간격·모서리·입력 높이·그림자를 바꿀 때는 이 파일을 수정하세요.`)})]}),v.jsxs(`ol`,{children:[v.jsxs(`li`,{children:[v.jsx(`h4`,{children:u(`1. 필요한 기본 UI를 설치하세요`)}),v.jsxs(`p`,{children:[u(`React·TypeScript·Tailwind v4와 shadcn/Radix가 준비된 프로젝트에서 실행합니다. `),v.jsx(`code`,{children:`@/`}),u(`가 `),v.jsx(`code`,{children:`src/`}),u(`를 가리키도록 설정하고, 코드에서 사용하는 `),v.jsx(`code`,{children:`lucide-react`}),u(`도 프로젝트에 설치되어 있어야 합니다.`)]}),i(t?v.jsxs(v.Fragment,{children:[v.jsx(`pre`,{tabIndex:0,"aria-label":i(`예제 설치 명령`),children:v.jsx(`code`,{children:t})}),v.jsx(f,{type:`button`,variant:`outline`,onClick:()=>void a(t),children:u(`설치 명령 복사`)})]}):v.jsx(`p`,{children:u(`사용 방법의 설치 명령으로 필요한 기본 UI·설치형 블록을 먼저 추가하세요.`)}))]}),v.jsxs(`li`,{children:[v.jsx(`h4`,{children:u(`2. 표시된 파일을 같은 폴더에 저장하세요`)}),v.jsx(`p`,{children:u(`아래 폴더는 배치 예시입니다. 파일명과 상대 경로를 유지하고, 각 파일 탭의 ‘파일 저장’ 또는 ‘복사’를 사용하세요. 다른 위치로 옮기면 import 경로도 함께 수정합니다. JSON Schema는 실행에 필요하지 않은 선택 파일입니다.`)}),v.jsx(`pre`,{tabIndex:0,"aria-label":i(`예제 폴더 구조`),children:v.jsx(`code`,{children:p.tree})}),v.jsx(f,{type:`button`,variant:`outline`,onClick:()=>void a(p.tree),children:u(`폴더 구조 복사`)}),v.jsx(`dl`,{children:i(p.roles.map(e=>v.jsxs(`div`,{children:[v.jsx(`dt`,{children:v.jsx(`code`,{children:e.path})}),v.jsx(`dd`,{children:i(e.role)})]},e.path)))})]}),v.jsxs(`li`,{children:[v.jsx(`h4`,{children:u(`3. 선택한 TSX를 페이지에서 불러오세요`)}),v.jsxs(`p`,{children:[u(`React/Vite 프로젝트의 `),v.jsx(`code`,{children:`src/App.tsx`}),u(` 같은 화면 파일에서 아래처럼 사용합니다. 라우터를 사용한다면 표시할 페이지 컴포넌트에 적용하세요. 기존 페이지에서는 import와`),i(` `),v.jsx(`code`,{children:`<SelectedExample />`}),u(` 부분을 적용하세요.`)]}),v.jsx(`pre`,{tabIndex:0,"aria-label":i(`화면 연결 코드`),children:v.jsx(`code`,{children:p.usage})}),v.jsx(f,{type:`button`,variant:`outline`,onClick:()=>void a(p.usage),children:u(`화면 연결 코드 복사`)})]}),v.jsxs(`li`,{children:[v.jsx(`h4`,{children:u(`4. 공통 파일과 데이터를 함께 연결하세요`)}),i(p.styleImports.map(e=>v.jsx(`p`,{children:e.importers.length?i(v.jsxs(v.Fragment,{children:[v.jsx(`code`,{children:e.importers.join(`, `)}),u(`에서`),i(` `),v.jsx(`code`,{children:e.path}),u(`를 이미 불러옵니다. 위 페이지에서 CSS를 중복 import할 필요가 없습니다.`)]})):i(v.jsxs(v.Fragment,{children:[u(`자동으로 불러오지 않는 `),v.jsx(`code`,{children:e.path}),u(`는 위 화면 연결 코드에 import를 포함했습니다.`)]}))},e.path))),i(!p.styleImports.length)&&i(v.jsx(`p`,{children:u(`이 예제에는 별도의 전용 CSS 파일이 없습니다. 설치한 기본 UI와 호스트의 테마 스타일을 사용합니다.`)})),i(p.frame)&&i(v.jsxs(`p`,{children:[v.jsx(`code`,{children:p.frame}),u(`는 예제의 제목·설명·배치를 감싸는 공통 화면 틀입니다. 그대로 함께 저장하며, 페이지에서 선택 예제를 이 틀로 다시 감싸지 않습니다.`)]})),i(p.hasShared)&&i(v.jsx(`p`,{children:u(`공통 구현에는 여러 예제가 사용하는 상태·검증·요청 처리가 들어 있습니다. 선택한 TSX의 상대 import를 유지하세요. 같은 공통 파일을 여러 화면에서 사용하면 그 파일의 수정이 해당 화면 모두에 반영됩니다.`)})),i(p.hasJson)&&i(v.jsxs(`p`,{children:[u(`샘플 JSON은 코드의 상대 경로로 불러옵니다. TypeScript의`),i(` `),v.jsx(`code`,{children:`compilerOptions.resolveJsonModule`}),u(`을`),i(` `),v.jsx(`code`,{children:`true`}),u(`로 설정하세요. 실제 데이터는 사용 방법의 ‘수정할 수 있는 주요 속성’과 ‘서비스 데이터 연결’ 안내에 따라 props로 전달하거나 샘플 데이터 부분을 교체합니다.`)]}))]}),v.jsxs(`li`,{children:[v.jsx(`h4`,{children:u(`5. 실행하고 서비스 동작을 연결하세요`)}),v.jsx(`p`,{children:u(`대상 프로젝트의 개발 서버를 실행하고 위 페이지를 엽니다. 먼저 샘플 화면을 확인한 뒤, 선택 예제의 공개 속성과 처리 함수에 실제 데이터·저장 동작을 연결하세요. 필요한 함수 이름과 인자는 사용 방법의 속성 표에서 확인할 수 있습니다.`)}),v.jsx(`p`,{id:c+`-tip`,children:u(`선택한 TSX만 복사하면 공통 파일을 찾지 못할 수 있습니다. 스타일이 빠지면 CSS 연결을, JSON을 읽지 못하면 파일 위치와 TypeScript 설정을 확인하세요.`)})]})]})]})]})]})}function x({itemId:e,entry:t,onCopy:n}){let m=g(e);if(!m||!/^[A-Za-z0-9_.-]+\.tsx$/.test(t))return null;let a=p(e),l=`import SelectedExample from "@/components/nfunction/${e}/${t.replace(/\.tsx$/,``)}"

export default function ExamplePage() {
  return <SelectedExample />
}
`;return v.jsxs(`section`,{className:`public-registry-install`,"aria-label":i(`공개 Registry 설치와 실행`),children:[v.jsx(`h3`,{children:u(`공개 Registry로 설치하고 실행하기`)}),i(!1)&&i(v.jsx(`p`,{role:`note`,children:i(`이 버전의 NFunction 전용 설치 도구는 아직 npm에 공개되지 않았습니다.`)})),v.jsx(`p`,{children:u(`선택한 예제의 TSX·전용 CSS·지원 파일과 필요한 공통 UI를 함께 설치합니다. 이 PC의 로컬 서버나 MCP 연결은 필요하지 않습니다. 최초 설치에는 인터넷이 필요합니다.`)}),v.jsxs(`ol`,{children:[v.jsxs(`li`,{children:[v.jsx(`h4`,{children:u(`1. 대상 프로젝트에서 설치하세요`)}),v.jsxs(`p`,{children:[u(`React·TypeScript·Tailwind v4 프로젝트 폴더에서 실행하세요. 기존 shadcn 프로젝트는 `),v.jsx(`code`,{children:`components.json`}),u(`의 경로·별칭을 자동으로 사용합니다. 이 파일이 없으면 `),v.jsxs(`code`,{children:[`npx `,r,` init`]}),u(`으로 설정을 만드세요. NFunction 전용 도구가 패키지에 포함된 원본을 설치하며 shadcn 설치 도구는 실행하지 않습니다. `),v.jsx(`code`,{children:`--dry-run`}),u(`을 붙이면 변경 파일만 확인합니다.`)]}),v.jsx(`pre`,{tabIndex:0,"aria-label":i(`공개 Registry 설치 명령`),children:v.jsx(`code`,{children:a})}),v.jsx(f,{type:`button`,variant:`outline`,onClick:()=>void n(a),children:u(`공개 설치 명령 복사`)})]}),v.jsxs(`li`,{children:[v.jsx(`h4`,{children:u(`2. 설치된 예제를 페이지에 연결하세요`)}),v.jsxs(`p`,{children:[u(`진입 파일: `),v.jsxs(`code`,{children:[`src/components/nfunction/`,e,`/`,t]}),u(`. 경로와 import 별칭은 `),v.jsx(`code`,{children:`timetwomo-saas-ui.json`}),u(`의 설정을 따릅니다. 기본 설정에서는 `),v.jsxs(`code`,{children:[`src/components/nfunction/`,e,`/`]}),u(`에 설치됩니다. 공통 구현·CSS·JSON은 같은 폴더에 함께 설치되므로 다시 복사할 필요가 없습니다. TypeScript와 빌드 도구에도 같은 별칭이 설정되어 있어야 합니다.`)]}),v.jsx(`pre`,{tabIndex:0,"aria-label":i(`공개 설치 화면 연결 코드`),children:v.jsx(`code`,{children:l})}),v.jsx(f,{type:`button`,variant:`outline`,onClick:()=>void n(l),children:u(`설치된 예제 연결 코드 복사`)}),v.jsx(`p`,{children:u(`별칭이 다르면 import 경로를 실제 설치 위치에 맞추세요. 기존 페이지를 통째로 교체하지 말고 필요한 import와 컴포넌트만 연결하세요.`)})]}),v.jsxs(`li`,{children:[v.jsx(`h4`,{children:u(`3. 테마를 확인하고 실행하세요`)}),v.jsx(`p`,{children:u(`기존 shadcn 테마를 그대로 사용하므로 추가로 연결할 CSS가 없습니다. 테마가 없는 새 프로젝트에서만 아래 명령으로 기본 테마를 설치하고, 출력된 import 줄을 전역 CSS에 추가하세요.`)}),v.jsx(`pre`,{tabIndex:0,"aria-label":i(`선택형 기본 테마 설치`),children:v.jsx(`code`,{children:p(`saas-ui-theme`)})}),v.jsxs(`p`,{children:[u(`대상 프로젝트의 개발 스크립트로 실행하세요. Windows PowerShell은 `),v.jsx(`code`,{children:`npm.cmd run dev`}),u(`, macOS·Linux는 `),v.jsx(`code`,{children:`npm run dev`}),u(`를 사용합니다. 실제 데이터·라우터·저장 동작은 호스트에서 연결합니다.`)]})]})]}),v.jsxs(`p`,{children:[u(`재적용·업데이트: `),v.jsx(`code`,{children:p(e,`update`)}),u(`. 같은 버전은 재적용이며, 새 배포본은 명령의 패키지 버전을 바꿔 선택합니다. 직접 수정한 파일은 기본적으로 보호합니다. 비교 후 `),v.jsx(`code`,{children:`--overwrite`}),u(`를 명시한 경우에만 백업하고 덮어씁니다. 자연어 수정은 AI 도구가 기존 파일의 필요한 부분을 편집하며 update가 AI 수정을 수행하지는 않습니다. 도구 사용료·유료 AI API 호출은 없습니다.`)]}),v.jsx(`p`,{children:u(`공개 기본 예제 기준입니다. 현재 미리보기에서 바꾼 세부 설정이 필요하면 아래 전체 코드 복사·파일 저장 방식을 사용하세요. ZIP으로 처음 실행하는 기존 방식도 계속 사용할 수 있습니다.`)}),v.jsxs(`p`,{children:[v.jsx(`a`,{href:m.usageUrl,target:`_blank`,rel:`noopener noreferrer`,children:u(`선택한 예제의 공개 사용법`)}),` · `,v.jsx(`a`,{href:`https://timshop7164.github.io/timetwomo-saas-ui/guide/local-mcp.html`,target:`_blank`,rel:`noopener noreferrer`,children:u(`로컬 MCP 설치·연결 안내`)})]})]})}var S={"@/sample-data/previews/app.samples.json":{path:`app.samples.json`,content:`{
  "lines": [
    "0,108 20,102 40,112 60,82 80,87 100,63 120,70 140,52 160,63 180,34 200,42 220,20 240,28 260,10 280,22 300,7",
    "0,106 20,94 40,100 60,79 80,94 100,49 120,61 140,44 160,70 180,47 200,25 220,35 240,13 260,23 280,8 300,15",
    "0,100 20,82 40,97 60,64 80,78 100,85 120,55 140,72 160,35 180,42 200,34 220,47 240,20 260,30 280,22 300,8"
  ],
  "collection1": [
    [
      "JK",
      "김지우",
      "Product designer",
      "관리자"
    ],
    [
      "SH",
      "서하린",
      "Frontend engineer",
      "멤버"
    ],
    [
      "MY",
      "민유진",
      "Product manager",
      "멤버"
    ]
  ],
  "values": {
    "name": "",
    "email": "",
    "password": "",
    "role": "멤버"
  },
  "members": [
    [
      "김지우",
      "jiwoo@acme.design",
      "관리자",
      "활성"
    ],
    [
      "서하린",
      "harin@acme.design",
      "멤버",
      "활성"
    ],
    [
      "민유진",
      "yujin@acme.design",
      "멤버",
      "초대 중"
    ],
    [
      "이도윤",
      "doyun@acme.design",
      "뷰어",
      "활성"
    ],
    [
      "박서준",
      "seojun@acme.design",
      "멤버",
      "활성"
    ],
    [
      "정수아",
      "sua@acme.design",
      "관리자",
      "활성"
    ],
    [
      "최아린",
      "arin@acme.design",
      "멤버",
      "초대 중"
    ]
  ],
  "payments": [
    [
      "INV-0107",
      "2026.10.21",
      "₩89,000",
      "완료"
    ],
    [
      "INV-0106",
      "2026.10.14",
      "₩49,000",
      "완료"
    ],
    [
      "INV-0105",
      "2026.10.07",
      "₩89,000",
      "대기"
    ],
    [
      "INV-0104",
      "2026.09.30",
      "₩29,000",
      "완료"
    ],
    [
      "INV-0103",
      "2026.09.23",
      "₩49,000",
      "완료"
    ],
    [
      "INV-0102",
      "2026.09.16",
      "₩89,000",
      "대기"
    ]
  ],
  "projects": [
    [
      "브랜드 리뉴얼",
      "김지우",
      "디자인",
      "진행 중"
    ],
    [
      "웹사이트 v2",
      "서하린",
      "개발",
      "진행 중"
    ],
    [
      "고객 인터뷰",
      "민유진",
      "리서치",
      "완료"
    ],
    [
      "온보딩 개선",
      "박서준",
      "제품",
      "대기"
    ],
    [
      "모바일 프로토타입",
      "최아린",
      "디자인",
      "진행 중"
    ],
    [
      "3분기 리뷰",
      "정수아",
      "운영",
      "완료"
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
      "name": "고객 대시보드",
      "status": "진행 중",
      "owner": "김지우",
      "email": "team1@example.com",
      "note": "팀의 다음 작업을 정리하는 예시 데이터입니다."
    },
    {
      "id": "2",
      "name": "브랜드 웹사이트",
      "status": "검토 중",
      "owner": "서하린",
      "email": "team2@example.com",
      "note": "팀의 다음 작업을 정리하는 예시 데이터입니다."
    },
    {
      "id": "3",
      "name": "모바일 온보딩",
      "status": "완료",
      "owner": "민유진",
      "email": "team3@example.com",
      "note": "팀의 다음 작업을 정리하는 예시 데이터입니다."
    },
    {
      "id": "4",
      "name": "팀 워크스페이스",
      "status": "진행 중",
      "owner": "김지우",
      "email": "team4@example.com",
      "note": "팀의 다음 작업을 정리하는 예시 데이터입니다."
    },
    {
      "id": "5",
      "name": "결제 경험 개선",
      "status": "검토 중",
      "owner": "서하린",
      "email": "team5@example.com",
      "note": "팀의 다음 작업을 정리하는 예시 데이터입니다."
    },
    {
      "id": "6",
      "name": "사용자 리서치",
      "status": "완료",
      "owner": "민유진",
      "email": "team6@example.com",
      "note": "팀의 다음 작업을 정리하는 예시 데이터입니다."
    },
    {
      "id": "7",
      "name": "분기별 제품 로드맵",
      "status": "진행 중",
      "owner": "김지우",
      "email": "team7@example.com",
      "note": "팀의 다음 작업을 정리하는 예시 데이터입니다."
    },
    {
      "id": "8",
      "name": "고객 대시보드 8",
      "status": "검토 중",
      "owner": "서하린",
      "email": "team8@example.com",
      "note": "팀의 다음 작업을 정리하는 예시 데이터입니다."
    },
    {
      "id": "9",
      "name": "브랜드 웹사이트 9",
      "status": "완료",
      "owner": "민유진",
      "email": "team9@example.com",
      "note": "팀의 다음 작업을 정리하는 예시 데이터입니다."
    },
    {
      "id": "10",
      "name": "모바일 온보딩 10",
      "status": "진행 중",
      "owner": "김지우",
      "email": "team10@example.com",
      "note": "팀의 다음 작업을 정리하는 예시 데이터입니다."
    },
    {
      "id": "11",
      "name": "팀 워크스페이스 11",
      "status": "검토 중",
      "owner": "서하린",
      "email": "team11@example.com",
      "note": "팀의 다음 작업을 정리하는 예시 데이터입니다."
    },
    {
      "id": "12",
      "name": "결제 경험 개선 12",
      "status": "완료",
      "owner": "민유진",
      "email": "team12@example.com",
      "note": "팀의 다음 작업을 정리하는 예시 데이터입니다."
    },
    {
      "id": "13",
      "name": "사용자 리서치 13",
      "status": "진행 중",
      "owner": "김지우",
      "email": "team13@example.com",
      "note": "팀의 다음 작업을 정리하는 예시 데이터입니다."
    }
  ],
  "newOptions": {
    "workspace-settings": {
      "title": "통합 설정",
      "readOnly": false,
      "pageSize": 6,
      "layout": "tabs"
    },
    "file-manager": {
      "title": "파일 관리",
      "readOnly": false,
      "pageSize": 6,
      "layout": "list"
    },
    "data-query-workbench": {
      "title": "상세 조회·결과 테이블",
      "readOnly": false,
      "pageSize": 20,
      "layout": "stacked"
    }
  },
  "collection1": [
    [
      "preview",
      "미리보기"
    ],
    [
      "usage",
      "사용 방법"
    ],
    [
      "source",
      "설치 소스"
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
        "개인 프로젝트 3개",
        "멤버 1명",
        "기본 기능"
      ]
    },
    {
      "id": "pro",
      "name": "Pro",
      "monthlyPrice": 29000,
      "annualMonthlyPrice": 23200,
      "currency": "KRW",
      "features": [
        "프로젝트 100개",
        "멤버 10명",
        "고급 분석"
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
        "프로젝트 무제한",
        "멤버 30명",
        "팀 관리와 권한"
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
      "label": "새 프로젝트 만들기",
      "keywords": [
        "new",
        "create"
      ]
    },
    {
      "id": "command-1",
      "label": "팀원 초대하기",
      "keywords": [
        "invite"
      ]
    },
    {
      "id": "command-2",
      "label": "결제 내역 보기",
      "keywords": [
        "billing",
        "payments"
      ]
    },
    {
      "id": "command-3",
      "label": "프로필 설정",
      "keywords": [
        "profile",
        "settings"
      ]
    },
    {
      "id": "command-4",
      "label": "도움말 열기",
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
      "title": "아직 등록한 항목이 없습니다.",
      "description": "첫 항목을 만들어 업무를 시작하세요."
    },
    {
      "state": "loading",
      "title": "자료를 불러오는 중입니다.",
      "description": "잠시 기다려 주세요."
    },
    {
      "state": "error",
      "title": "자료를 불러오지 못했습니다.",
      "description": "이전 입력을 유지하고 다시 시도할 수 있습니다."
    }
  ],
  "complete": "샘플 동작을 완료했습니다. 실제 데이터는 호스트 콜백으로 연결하세요."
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
    "favorite": "프로젝트 즐겨찾기",
    "archive": "프로젝트 보관",
    "saveHint": "자주 쓰는 프로젝트에 저장",
    "removeHint": "즐겨찾기에서 해제",
    "archiveHint": "프로젝트를 보관함으로 이동"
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
    "김지우",
    "서하린",
    "민유진"
  ],
  "initialItems": [
    {
      "id": 1,
      "name": "Acme Studio",
      "owner": "김지우",
      "status": "신규",
      "email": "team1@example.com",
      "note": "다음 미팅에서 팀의 요구사항과 진행 일정을 확인해 주세요."
    },
    {
      "id": 2,
      "name": "오월 디자인",
      "owner": "서하린",
      "status": "상담 중",
      "email": "team2@example.com",
      "note": "다음 미팅에서 팀의 요구사항과 진행 일정을 확인해 주세요."
    },
    {
      "id": 3,
      "name": "그로브 테크",
      "owner": "민유진",
      "status": "계약",
      "email": "team3@example.com",
      "note": "다음 미팅에서 팀의 요구사항과 진행 일정을 확인해 주세요."
    },
    {
      "id": 4,
      "name": "모노 스튜디오",
      "owner": "김지우",
      "status": "신규",
      "email": "team4@example.com",
      "note": "다음 미팅에서 팀의 요구사항과 진행 일정을 확인해 주세요."
    },
    {
      "id": 5,
      "name": "라이트 웍스",
      "owner": "서하린",
      "status": "상담 중",
      "email": "team5@example.com",
      "note": "다음 미팅에서 팀의 요구사항과 진행 일정을 확인해 주세요."
    },
    {
      "id": 6,
      "name": "스테이플 팀",
      "owner": "민유진",
      "status": "계약",
      "email": "team6@example.com",
      "note": "다음 미팅에서 팀의 요구사항과 진행 일정을 확인해 주세요."
    },
    {
      "id": 7,
      "name": "노스랩",
      "owner": "김지우",
      "status": "신규",
      "email": "team7@example.com",
      "note": "다음 미팅에서 팀의 요구사항과 진행 일정을 확인해 주세요."
    },
    {
      "id": 8,
      "name": "클라우드 나인",
      "owner": "서하린",
      "status": "상담 중",
      "email": "team8@example.com",
      "note": "다음 미팅에서 팀의 요구사항과 진행 일정을 확인해 주세요."
    },
    {
      "id": 9,
      "name": "리프 컴퍼니",
      "owner": "민유진",
      "status": "계약",
      "email": "team9@example.com",
      "note": "다음 미팅에서 팀의 요구사항과 진행 일정을 확인해 주세요."
    },
    {
      "id": 10,
      "name": "블루 포인트",
      "owner": "김지우",
      "status": "신규",
      "email": "team10@example.com",
      "note": "다음 미팅에서 팀의 요구사항과 진행 일정을 확인해 주세요."
    },
    {
      "id": 11,
      "name": "폴라리스",
      "owner": "서하린",
      "status": "상담 중",
      "email": "team11@example.com",
      "note": "다음 미팅에서 팀의 요구사항과 진행 일정을 확인해 주세요."
    },
    {
      "id": 12,
      "name": "여러 지역의 고객 경험을 함께 설계하는 크리에이티브 파트너스",
      "owner": "민유진",
      "status": "계약",
      "email": "team12@example.com",
      "note": "다음 미팅에서 팀의 요구사항과 진행 일정을 확인해 주세요."
    },
    {
      "id": 13,
      "name": "오브젝트",
      "owner": "김지우",
      "status": "신규",
      "email": "team13@example.com",
      "note": "다음 미팅에서 팀의 요구사항과 진행 일정을 확인해 주세요."
    },
    {
      "id": 14,
      "name": "브릿지",
      "owner": "서하린",
      "status": "상담 중",
      "email": "team14@example.com",
      "note": "다음 미팅에서 팀의 요구사항과 진행 일정을 확인해 주세요."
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
      "question": "이 데모는 실제 서비스에 연결되나요?",
      "answer": "기본 예제는 브라우저 메모리에서 동작합니다. 실제 저장과 권한 검증은 서비스의 처리 함수를 연결하세요."
    },
    {
      "id": "theme",
      "question": "컴포넌트의 테마를 바꿀 수 있나요?",
      "answer": "사이트의 조합 패널과 상단 테마 버튼으로 색상과 라이트·다크 모드를 비교할 수 있습니다. 제공 코드는 호스트의 테마 변수를 따릅니다."
    },
    {
      "id": "source",
      "question": "예제 소스는 어디서 확인하나요?",
      "answer": "코드 탭에서 선택한 화면과 공통 구현·화면 틀·CSS·JSON·스키마 여섯 파일을 확인하고 함께 저장하세요."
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
    "name": "브랜드 리뉴얼",
    "description": "파일 12개 · 팀원 4명"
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
    "name": "고객 대시보드",
    "ownerId": "jiwoo",
    "statusId": "active",
    "dueDate": "2026-11-30",
    "completed": 18,
    "total": 24,
    "description": "팀이 매일 사용하는 정보를 한곳에 모으는 대시보드입니다. 주요 지표와 고객 활동을 확인할 수 있습니다."
  },
  "owners": [
    {
      "id": "jiwoo",
      "label": "김지우"
    },
    {
      "id": "harin",
      "label": "서하린"
    },
    {
      "id": "yujin",
      "label": "민유진"
    }
  ],
  "statuses": [
    {
      "id": "active",
      "label": "진행 중"
    },
    {
      "id": "review",
      "label": "검토 중"
    },
    {
      "id": "done",
      "label": "완료"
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
      "label": "프로젝트",
      "description": "아이디어를 다음 결과로 연결하세요.",
      "subsections": [
        {
          "id": "all",
          "label": "전체 프로젝트"
        },
        {
          "id": "active",
          "label": "진행 중"
        },
        {
          "id": "archived",
          "label": "보관함"
        }
      ],
      "cards": [
        {
          "id": "dashboard",
          "title": "고객 대시보드",
          "description": "디자인 팀 · 진행 중",
          "groupId": "active"
        },
        {
          "id": "brand",
          "title": "브랜드 웹사이트",
          "description": "제품 팀 · 진행 중",
          "groupId": "active"
        },
        {
          "id": "mobile",
          "title": "모바일 앱",
          "description": "개발 팀 · 보관됨",
          "groupId": "archived"
        }
      ]
    },
    {
      "id": "activity",
      "label": "팀 활동",
      "description": "팀이 함께 만든 변화를 확인하세요.",
      "subsections": [
        {
          "id": "all",
          "label": "전체 활동"
        },
        {
          "id": "comments",
          "label": "댓글"
        },
        {
          "id": "changes",
          "label": "변경 내역"
        }
      ],
      "cards": [
        {
          "id": "feedback",
          "title": "디자인 피드백 도착",
          "description": "새로운 의견을 확인하세요.",
          "groupId": "comments"
        },
        {
          "id": "done",
          "title": "이번 주 작업 완료",
          "description": "팀의 진행 상황을 확인하세요.",
          "groupId": "changes"
        }
      ]
    },
    {
      "id": "settings",
      "label": "설정",
      "description": "우리 팀에 맞는 작업 환경을 만드세요.",
      "subsections": [
        {
          "id": "all",
          "label": "전체 설정"
        },
        {
          "id": "general",
          "label": "일반"
        },
        {
          "id": "notifications",
          "label": "알림"
        }
      ],
      "cards": [
        {
          "id": "workspace",
          "title": "워크스페이스 정보",
          "description": "팀에서 사용할 기본 정보입니다.",
          "groupId": "general"
        },
        {
          "id": "notice",
          "title": "알림 수신 설정",
          "description": "필요한 소식만 확인하세요.",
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
    "name": "고객 대시보드",
    "ownerId": "jiwoo",
    "statusId": "active",
    "dueDate": "2026-11-30",
    "completed": 18,
    "total": 24,
    "description": "팀이 매일 사용하는 정보를 한곳에 모으는 대시보드입니다. 주요 지표와 고객 활동을 확인할 수 있습니다."
  },
  "owners": [
    {
      "id": "jiwoo",
      "label": "김지우"
    },
    {
      "id": "harin",
      "label": "서하린"
    },
    {
      "id": "yujin",
      "label": "민유진"
    }
  ],
  "statuses": [
    {
      "id": "active",
      "label": "진행 중"
    },
    {
      "id": "review",
      "label": "검토 중"
    },
    {
      "id": "done",
      "label": "완료"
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
    "name": "첫 번째 프로젝트"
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
    "name": "김지우",
    "email": "jiwoo@example.com",
    "bio": "복잡한 문제를 편안한 경험으로 만듭니다."
  },
  "customers": [
    {
      "id": "1",
      "name": "스튜디오 아크",
      "company": "Acme Studio",
      "email": "contact0@example.com",
      "phone": "02-0000-0000",
      "owner": "김지우",
      "status": "잠재 고객",
      "note": "팀이 함께 관리하는 예시 연락처입니다."
    },
    {
      "id": "2",
      "name": "노바 디자인",
      "company": "Nova Design",
      "email": "contact1@example.com",
      "phone": "02-0000-0000",
      "owner": "서하린",
      "status": "진행 중",
      "note": "팀이 함께 관리하는 예시 연락처입니다."
    },
    {
      "id": "3",
      "name": "모노랩",
      "company": "Mono Lab",
      "email": "contact2@example.com",
      "phone": "02-0000-0000",
      "owner": "김지우",
      "status": "계약 고객",
      "note": "팀이 함께 관리하는 예시 연락처입니다."
    },
    {
      "id": "4",
      "name": "플로우 파트너스",
      "company": "Acme Studio",
      "email": "contact3@example.com",
      "phone": "02-0000-0000",
      "owner": "서하린",
      "status": "잠재 고객",
      "note": "팀이 함께 관리하는 예시 연락처입니다."
    },
    {
      "id": "5",
      "name": "스튜디오 아크 5",
      "company": "Nova Design",
      "email": "contact4@example.com",
      "phone": "02-0000-0000",
      "owner": "김지우",
      "status": "진행 중",
      "note": "팀이 함께 관리하는 예시 연락처입니다."
    },
    {
      "id": "6",
      "name": "노바 디자인 6",
      "company": "Mono Lab",
      "email": "contact5@example.com",
      "phone": "02-0000-0000",
      "owner": "서하린",
      "status": "계약 고객",
      "note": "팀이 함께 관리하는 예시 연락처입니다."
    },
    {
      "id": "7",
      "name": "모노랩 7",
      "company": "Acme Studio",
      "email": "contact6@example.com",
      "phone": "02-0000-0000",
      "owner": "김지우",
      "status": "잠재 고객",
      "note": "팀이 함께 관리하는 예시 연락처입니다."
    },
    {
      "id": "8",
      "name": "플로우 파트너스 8",
      "company": "Nova Design",
      "email": "contact7@example.com",
      "phone": "02-0000-0000",
      "owner": "서하린",
      "status": "진행 중",
      "note": "팀이 함께 관리하는 예시 연락처입니다."
    },
    {
      "id": "9",
      "name": "스튜디오 아크 9",
      "company": "Mono Lab",
      "email": "contact8@example.com",
      "phone": "02-0000-0000",
      "owner": "김지우",
      "status": "계약 고객",
      "note": "팀이 함께 관리하는 예시 연락처입니다."
    },
    {
      "id": "10",
      "name": "노바 디자인 10",
      "company": "Acme Studio",
      "email": "contact9@example.com",
      "phone": "02-0000-0000",
      "owner": "서하린",
      "status": "잠재 고객",
      "note": "팀이 함께 관리하는 예시 연락처입니다."
    },
    {
      "id": "11",
      "name": "모노랩 11",
      "company": "Nova Design",
      "email": "contact10@example.com",
      "phone": "02-0000-0000",
      "owner": "김지우",
      "status": "진행 중",
      "note": "팀이 함께 관리하는 예시 연락처입니다."
    },
    {
      "id": "12",
      "name": "플로우 파트너스 12",
      "company": "Mono Lab",
      "email": "contact11@example.com",
      "phone": "02-0000-0000",
      "owner": "서하린",
      "status": "계약 고객",
      "note": "팀이 함께 관리하는 예시 연락처입니다."
    },
    {
      "id": "13",
      "name": "스튜디오 아크 13",
      "company": "Acme Studio",
      "email": "contact12@example.com",
      "phone": "02-0000-0000",
      "owner": "김지우",
      "status": "잠재 고객",
      "note": "팀이 함께 관리하는 예시 연락처입니다."
    }
  ],
  "members": [
    {
      "id": "self",
      "name": "김지우",
      "email": "jiwoo@example.com",
      "role": "admin",
      "status": "active"
    },
    {
      "id": "admin2",
      "name": "민유진",
      "email": "yujin@example.com",
      "role": "admin",
      "status": "active"
    },
    {
      "id": "editor",
      "name": "서하린",
      "email": "harin@example.com",
      "role": "editor",
      "status": "active"
    },
    {
      "id": "viewer",
      "name": "이도윤",
      "email": "doyun@example.com",
      "role": "viewer",
      "status": "active"
    },
    {
      "id": "invite",
      "name": "정수아",
      "email": "sua@example.com",
      "role": "editor",
      "status": "invited"
    },
    {
      "id": "disabled",
      "name": "박서준",
      "email": "seojun@example.com",
      "role": "viewer",
      "status": "disabled"
    }
  ],
  "dashboardMetrics": [
    {
      "id": "projects",
      "label": "진행 프로젝트",
      "baseValue": 12,
      "scale": true,
      "suffix": "",
      "change": "이전 기간 대비 +18%",
      "chartTitle": "프로젝트 추이",
      "chartOffset": 0
    },
    {
      "id": "tasks",
      "label": "완료한 작업",
      "baseValue": 46,
      "scale": true,
      "suffix": "",
      "change": "이전 기간 대비 +12%",
      "chartTitle": "완료 작업 추이",
      "chartOffset": 30
    },
    {
      "id": "members",
      "label": "활성 팀원",
      "baseValue": 8,
      "scale": false,
      "suffix": "명",
      "change": "이번 주 +2명",
      "chartTitle": "팀원 활동 추이",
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
      "title": "디자인 리뷰를 완료했습니다.",
      "description": "브랜드 대시보드 · 디자인 팀",
      "time": "방금"
    },
    {
      "id": "2",
      "title": "새 프로젝트를 시작했습니다.",
      "description": "팀 워크스페이스 · 김지우",
      "time": "1시간 전"
    },
    {
      "id": "3",
      "title": "고객 정보를 업데이트했습니다.",
      "description": "고객 관리 · 서하린",
      "time": "2시간 전"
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
      "name": "고객 대시보드",
      "ownerId": "jiwoo",
      "statusId": "active"
    },
    {
      "id": "brand-renewal",
      "name": "브랜드 리뉴얼",
      "ownerId": "harin",
      "statusId": "review"
    },
    {
      "id": "mobile-app",
      "name": "모바일 앱",
      "ownerId": "jiwoo",
      "statusId": "done"
    }
  ],
  "statuses": [
    {
      "id": "active",
      "label": "진행 중"
    },
    {
      "id": "review",
      "label": "검토 중"
    },
    {
      "id": "done",
      "label": "완료"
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
  "draft": { "name": "", "email": "", "role": "member", "updates": true },
  "roles": [
    { "value": "member", "label": "멤버", "description": "프로젝트를 만들고 편집할 수 있습니다." },
    { "value": "admin", "label": "관리자", "description": "팀원과 워크스페이스 설정을 관리할 수 있습니다." },
    { "value": "viewer", "label": "뷰어", "description": "허용된 프로젝트를 조회할 수 있습니다." }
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
      "label": "대시보드",
      "icon": "dashboard",
      "description": "이번 주 완료한 작업이 12개 늘었어요.",
      "value": "24",
      "metricLabel": "진행 중인 작업"
    },
    {
      "id": "projects",
      "label": "프로젝트",
      "icon": "projects",
      "description": "팀의 다음 아이디어를 모으는 공간입니다.",
      "value": "8",
      "metricLabel": "진행 중인 프로젝트"
    },
    {
      "id": "team",
      "label": "팀 멤버",
      "icon": "team",
      "description": "다양한 관점이 더 좋은 제품을 만듭니다.",
      "value": "6",
      "metricLabel": "함께하는 팀원"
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
  "description": "이미지를 추가해 실제 로컬 미리보기를 확인하세요."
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
    { "id": "success", "label": "성공", "title": "변경 사항을 저장했어요.", "description": "새로운 설정을 반영했습니다.", "tone": "success" },
    { "id": "error", "label": "오류", "title": "저장하지 못했어요.", "description": "네트워크 연결 상태를 확인해 주세요.", "tone": "error" },
    { "id": "warning", "label": "주의", "title": "사용량이 한도에 가까워요.", "description": "플랜의 사용량을 미리 확인해 보세요.", "tone": "warning" },
    { "id": "info", "label": "안내", "title": "새로운 기능을 만나 보세요.", "description": "새 기능을 둘러보고 의견을 남겨 주세요.", "tone": "info" }
  ]
}
`},"@/sample-data/previews/inline-alert.schema.json":{path:`inline-alert.schema.json`,content:`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Inline alert example data",
  "type": "object",
  "additionalProperties": false,
  "required": ["messages"],
  "properties": {
    "messages": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": false,
        "required": ["id", "label", "title", "description", "tone"],
        "properties": {
          "id": { "type": "string", "minLength": 1 },
          "label": { "type": "string", "minLength": 1 },
          "title": { "type": "string", "minLength": 1 },
          "description": { "type": "string" },
          "tone": { "enum": ["success", "error", "warning", "info"] }
        }
      }
    }
  }
}
`},"@/sample-data/previews/input-group-example.samples.json":{path:`input-group-example.samples.json`,content:`{
  "projects": [
    "고객 대시보드",
    "브랜드 가이드",
    "모바일 앱"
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
      "description": "Pro 월간 구독",
      "amount": 29000,
      "currency": "KRW",
      "status": "paid"
    },
    {
      "id": "INV-0103",
      "date": "2026-09-01",
      "description": "Pro 월간 구독",
      "amount": 29000,
      "currency": "KRW",
      "status": "paid"
    },
    {
      "id": "INV-0102",
      "date": "2026-08-01",
      "description": "Pro 월간 구독",
      "amount": 29000,
      "currency": "KRW",
      "status": "pending"
    },
    {
      "id": "INV-0101",
      "date": "2026-07-01",
      "description": "Pro 월간 구독",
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
    "name": "브랜드 리뉴얼",
    "status": "진행 중"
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
      "name": "고객 대시보드",
      "team": "디자인 팀",
      "dueDate": "2026-11-06",
      "description": "고객 대시보드의 목표와 일정을 팀과 공유하세요.",
      "tasks": [
        "리서치 정리",
        "화면 설계",
        "프로토타입 제작"
      ],
      "activity": "김지우님이 프로젝트 설명을 업데이트했습니다."
    },
    {
      "id": "brand",
      "name": "브랜드 웹사이트",
      "team": "디자인 팀",
      "dueDate": "2026-11-06",
      "description": "브랜드 웹사이트의 목표와 일정을 팀과 공유하세요.",
      "tasks": [
        "리서치 정리",
        "화면 설계",
        "프로토타입 제작"
      ],
      "activity": "김지우님이 프로젝트 설명을 업데이트했습니다."
    },
    {
      "id": "mobile",
      "name": "모바일 앱",
      "team": "디자인 팀",
      "dueDate": "2026-11-06",
      "description": "모바일 앱의 목표와 일정을 팀과 공유하세요.",
      "tasks": [
        "리서치 정리",
        "화면 설계",
        "프로토타입 제작"
      ],
      "activity": "김지우님이 프로젝트 설명을 업데이트했습니다."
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
    "name": "김지우",
    "role": "프로덕트 디자이너",
    "team": "디자인 팀",
    "status": "서울 · 업무 중",
    "bio": "복잡한 문제를 편안한 경험으로 만듭니다.",
    "initials": "지우"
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
    "label": "월간 반복 매출",
    "valueText": "₩24,860,000",
    "trendText": "지난달 대비 +18.6%",
    "title": "월간 반복 매출 · MRR",
    "description": "현재 활성 구독의 월 환산 매출입니다. 연간 구독은 12개월로 나누어 계산하며, 일회성 결제는 제외합니다.",
    "formula": "월 구독 + 연 구독 ÷ 12",
    "note": "이 화면의 금액은 예시 데이터입니다."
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
      "question": "이 데모는 실제 서비스에 연결되나요?",
      "answer": "기본 예제는 브라우저 메모리에서 동작합니다. 실제 저장과 권한 검증은 서비스의 처리 함수를 연결하세요."
    },
    {
      "id": "theme",
      "question": "컴포넌트의 테마를 바꿀 수 있나요?",
      "answer": "사이트의 조합 패널과 상단 테마 버튼으로 색상과 라이트·다크 모드를 비교할 수 있습니다. 제공 코드는 호스트의 테마 변수를 따릅니다."
    },
    {
      "id": "source",
      "question": "예제 소스는 어디서 확인하나요?",
      "answer": "코드 탭에서 선택한 화면과 공통 구현·화면 틀·CSS·JSON·스키마 여섯 파일을 확인하고 함께 저장하세요."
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
  "description": "여러 파일을 선택하거나 끌어다 놓으세요. 최대 5개까지 추가할 수 있어요."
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
      "name": "브랜드 가이드 1.txt",
      "size": 33,
      "type": "text/plain",
      "updatedAt": "2026-10-20T09:00:00Z"
    },
    {
      "id": "seed-1",
      "name": "회의 기록 2.txt",
      "size": 33,
      "type": "text/plain",
      "updatedAt": "2026-10-21T09:00:00Z"
    },
    {
      "id": "seed-2",
      "name": "프로젝트 계획 3.txt",
      "size": 33,
      "type": "text/plain",
      "updatedAt": "2026-10-22T09:00:00Z"
    },
    {
      "id": "seed-3",
      "name": "리서치 메모 4.txt",
      "size": 33,
      "type": "text/plain",
      "updatedAt": "2026-10-23T09:00:00Z"
    },
    {
      "id": "seed-4",
      "name": "브랜드 가이드 5.txt",
      "size": 33,
      "type": "text/plain",
      "updatedAt": "2026-10-24T09:00:00Z"
    },
    {
      "id": "seed-5",
      "name": "회의 기록 6.txt",
      "size": 33,
      "type": "text/plain",
      "updatedAt": "2026-10-25T09:00:00Z"
    },
    {
      "id": "seed-6",
      "name": "프로젝트 계획 7.txt",
      "size": 33,
      "type": "text/plain",
      "updatedAt": "2026-10-26T09:00:00Z"
    },
    {
      "id": "seed-7",
      "name": "리서치 메모 8.txt",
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
      "title": "프로젝트 초대를 받았어요.",
      "text": "김지우님이 브랜드 리뉴얼에 초대했어요.",
      "time": "방금"
    },
    {
      "id": "review",
      "title": "리뷰가 도착했어요.",
      "text": "와이어프레임에 새 의견이 달렸어요.",
      "time": "10분 전"
    },
    {
      "id": "report",
      "title": "주간 리포트가 준비됐어요.",
      "text": "이번 주 팀의 성과를 확인해 보세요.",
      "time": "1시간 전"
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
  "saved": "저장했습니다.",
  "failed": "저장하지 못했습니다. 다시 시도해 주세요.",
  "saving": "저장 중입니다.",
  "deleted": "샘플 항목을 삭제했습니다.",
  "restored": "샘플 항목을 되돌렸습니다."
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
      "label": "수량",
      "description": "0~100 사이 정수입니다. 방향키 위·아래로도 조절할 수 있습니다."
    },
    {
      "value": 24860000,
      "label": "예산 금액",
      "description": "원화로 표시하고 저장에는 쉼표 없는 숫자를 전달합니다."
    },
    {
      "value": 1234.5,
      "label": "독일식 숫자",
      "description": "예: 1.234,50 · 소수점 두 자리, 0~10,000 범위입니다."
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
      "label": "프로필 작성하기",
      "duration": "1분"
    },
    {
      "id": "workspace",
      "label": "워크스페이스 만들기",
      "duration": "2분"
    },
    {
      "id": "team",
      "label": "팀원 초대하기",
      "duration": "1분"
    },
    {
      "id": "project",
      "label": "첫 프로젝트 시작하기",
      "duration": "3분"
    }
  ],
  "steps": [
    "이름",
    "팀 유형",
    "확인"
  ],
  "teamTypes": [
    {
      "value": "personal",
      "label": "개인",
      "description": "나의 아이디어를 위한 공간"
    },
    {
      "value": "team",
      "label": "팀",
      "description": "함께 만드는 프로젝트"
    },
    {
      "value": "enterprise",
      "label": "기업",
      "description": "여러 팀과 협업하는 공간"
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
      "label": "디자인"
    },
    {
      "id": "development",
      "label": "개발"
    },
    {
      "id": "product",
      "label": "제품 기획"
    },
    {
      "id": "marketing",
      "label": "마케팅"
    },
    {
      "id": "data",
      "label": "데이터"
    },
    {
      "id": "operations",
      "label": "운영"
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
      "label": "워크스페이스"
    },
    {
      "id": "projects",
      "label": "프로젝트",
      "parentId": "workspace"
    },
    {
      "id": "design",
      "label": "디자인",
      "parentId": "projects"
    }
  ],
  "items": [
    {
      "id": "file-0",
      "label": "브랜드 가이드",
      "folderId": "design"
    },
    {
      "id": "file-1",
      "label": "웹사이트 리뉴얼",
      "folderId": "design"
    },
    {
      "id": "file-2",
      "label": "고객 인터뷰",
      "folderId": "design"
    },
    {
      "id": "file-3",
      "label": "온보딩 개선",
      "folderId": "design"
    },
    {
      "id": "file-4",
      "label": "디자인 시스템",
      "folderId": "design"
    },
    {
      "id": "file-5",
      "label": "신규 캠페인",
      "folderId": "projects"
    },
    {
      "id": "file-6",
      "label": "모바일 화면",
      "folderId": "projects"
    },
    {
      "id": "file-7",
      "label": "분기 회고",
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
      "status": "완료",
      "currency": "KRW"
    },
    {
      "id": "INV-0106",
      "invoiceId": "INV-0106",
      "date": "2026-10-14",
      "amount": 49000,
      "status": "완료",
      "currency": "KRW"
    },
    {
      "id": "INV-0105",
      "invoiceId": "INV-0105",
      "date": "2026-10-07",
      "amount": 89000,
      "status": "대기",
      "currency": "KRW"
    },
    {
      "id": "INV-0104",
      "invoiceId": "INV-0104",
      "date": "2026-09-30",
      "amount": 29000,
      "status": "완료",
      "currency": "KRW"
    },
    {
      "id": "INV-0103",
      "invoiceId": "INV-0103",
      "date": "2026-09-23",
      "amount": 49000,
      "status": "완료",
      "currency": "KRW"
    },
    {
      "id": "INV-0102",
      "invoiceId": "INV-0102",
      "date": "2026-09-16",
      "amount": 89000,
      "status": "대기",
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
        "개인 프로젝트 3개",
        "멤버 1명",
        "기본 기능"
      ]
    },
    {
      "id": "pro",
      "name": "Pro",
      "monthlyPrice": 29000,
      "annualMonthlyPrice": 23200,
      "currency": "KRW",
      "features": [
        "프로젝트 100개",
        "멤버 10명",
        "고급 분석"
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
        "프로젝트 무제한",
        "멤버 30명",
        "팀 관리와 권한"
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
    "김지우",
    "서하린",
    "민유진"
  ],
  "initialItems": [
    {
      "id": 1,
      "name": "고객 대시보드",
      "owner": "김지우",
      "status": "진행 중",
      "email": "team1@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 2,
      "name": "브랜드 웹사이트",
      "owner": "서하린",
      "status": "검토 중",
      "email": "team2@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 3,
      "name": "모바일 앱",
      "owner": "민유진",
      "status": "완료",
      "email": "team3@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 4,
      "name": "디자인 시스템",
      "owner": "김지우",
      "status": "진행 중",
      "email": "team4@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 5,
      "name": "결제 페이지",
      "owner": "서하린",
      "status": "검토 중",
      "email": "team5@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 6,
      "name": "사용자 리서치",
      "owner": "민유진",
      "status": "완료",
      "email": "team6@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 7,
      "name": "팀 워크스페이스",
      "owner": "김지우",
      "status": "진행 중",
      "email": "team7@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 8,
      "name": "온보딩 개선",
      "owner": "서하린",
      "status": "검토 중",
      "email": "team8@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 9,
      "name": "데이터 리포트",
      "owner": "민유진",
      "status": "완료",
      "email": "team9@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 10,
      "name": "알림 센터",
      "owner": "김지우",
      "status": "진행 중",
      "email": "team10@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 11,
      "name": "도움말 페이지",
      "owner": "서하린",
      "status": "검토 중",
      "email": "team11@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 12,
      "name": "다국어 고객 경험과 접근성 개선을 위한 통합 프로젝트",
      "owner": "민유진",
      "status": "완료",
      "email": "team12@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 13,
      "name": "파트너 포털",
      "owner": "김지우",
      "status": "진행 중",
      "email": "team13@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
    },
    {
      "id": 14,
      "name": "분기별 제품 로드맵",
      "owner": "서하린",
      "status": "검토 중",
      "email": "team14@example.com",
      "note": "팀이 매일 사용하는 경험을 더 편안하게 만드는 작업입니다."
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
      "label": "개요",
      "title": "브랜드 리뉴얼",
      "description": "새로운 브랜드의 모습을 함께 만들고 있습니다.",
      "metric": {
        "label": "완료한 작업",
        "value": "12 / 18"
      }
    },
    {
      "id": "activity",
      "label": "활동",
      "title": "최근 활동",
      "entries": [
        {
          "id": "activity-0",
          "label": "김지우님이 시안을 올렸습니다."
        },
        {
          "id": "activity-1",
          "label": "서하린님이 작업을 완료했습니다."
        },
        {
          "id": "activity-2",
          "label": "민유진님이 피드백을 남겼습니다."
        }
      ]
    },
    {
      "id": "files",
      "label": "파일",
      "title": "프로젝트 파일",
      "entries": [
        {
          "id": "file-0",
          "label": "brand-guide.pdf",
          "meta": "최근 수정"
        },
        {
          "id": "file-1",
          "label": "wireframe.fig",
          "meta": "최근 수정"
        },
        {
          "id": "file-2",
          "label": "meeting-notes.md",
          "meta": "최근 수정"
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
      "name": "브랜드 리뉴얼",
      "owner": "김지우",
      "category": "디자인",
      "status": "진행 중"
    },
    {
      "id": "project-1",
      "name": "웹사이트 v2",
      "owner": "서하린",
      "category": "개발",
      "status": "진행 중"
    },
    {
      "id": "project-2",
      "name": "고객 인터뷰",
      "owner": "민유진",
      "category": "리서치",
      "status": "완료"
    },
    {
      "id": "project-3",
      "name": "온보딩 개선",
      "owner": "박서준",
      "category": "제품",
      "status": "대기"
    },
    {
      "id": "project-4",
      "name": "모바일 프로토타입",
      "owner": "최아린",
      "category": "디자인",
      "status": "진행 중"
    },
    {
      "id": "project-5",
      "name": "3분기 리뷰",
      "owner": "정수아",
      "category": "운영",
      "status": "완료"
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
`},"@/sample-data/previews/query-records.samples.json":JSON.parse(`{"path":"query-records.samples.json","content":"{\\n  \\"records\\": [\\n    {\\n      \\"id\\": \\"1\\",\\n      \\"code\\": \\"PRJ-0001\\",\\n      \\"name\\": \\"고객 대시보드 1\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 110000,\\n      \\"createdAt\\": \\"2026-10-01\\",\\n      \\"dueDate\\": \\"2026-10-01\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": true\\n    },\\n    {\\n      \\"id\\": \\"2\\",\\n      \\"code\\": \\"PRJ-0002\\",\\n      \\"name\\": \\"브랜드 리뉴얼 2\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 220000,\\n      \\"createdAt\\": \\"2026-10-02\\",\\n      \\"dueDate\\": \\"2026-11-02\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"3\\",\\n      \\"code\\": \\"PRJ-0003\\",\\n      \\"name\\": \\"모바일 온보딩 3\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 330000,\\n      \\"createdAt\\": \\"2026-10-03\\",\\n      \\"dueDate\\": \\"2026-11-03\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"4\\",\\n      \\"code\\": \\"PRJ-0004\\",\\n      \\"name\\": \\"파트너 운영 포털 4\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 440000,\\n      \\"createdAt\\": \\"2026-10-04\\",\\n      \\"dueDate\\": \\"2026-11-04\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"5\\",\\n      \\"code\\": \\"PRJ-0005\\",\\n      \\"name\\": \\"고객 대시보드 5\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 550000,\\n      \\"createdAt\\": \\"2026-10-05\\",\\n      \\"dueDate\\": \\"2026-11-05\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"6\\",\\n      \\"code\\": \\"PRJ-0006\\",\\n      \\"name\\": \\"브랜드 리뉴얼 6\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 660000,\\n      \\"createdAt\\": \\"2026-10-06\\",\\n      \\"dueDate\\": \\"2026-10-06\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"7\\",\\n      \\"code\\": \\"PRJ-0007\\",\\n      \\"name\\": \\"모바일 온보딩 7\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 770000,\\n      \\"createdAt\\": \\"2026-10-07\\",\\n      \\"dueDate\\": \\"2026-11-07\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"8\\",\\n      \\"code\\": \\"PRJ-0008\\",\\n      \\"name\\": \\"파트너 운영 포털 8\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 880000,\\n      \\"createdAt\\": \\"2026-10-08\\",\\n      \\"dueDate\\": \\"2026-11-08\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"9\\",\\n      \\"code\\": \\"PRJ-0009\\",\\n      \\"name\\": \\"고객 대시보드 9\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 990000,\\n      \\"createdAt\\": \\"2026-10-09\\",\\n      \\"dueDate\\": \\"2026-11-09\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"10\\",\\n      \\"code\\": \\"PRJ-0010\\",\\n      \\"name\\": \\"브랜드 리뉴얼 10\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 1100000,\\n      \\"createdAt\\": \\"2026-10-10\\",\\n      \\"dueDate\\": \\"2026-11-10\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"11\\",\\n      \\"code\\": \\"PRJ-0011\\",\\n      \\"name\\": \\"모바일 온보딩 11\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 1210000,\\n      \\"createdAt\\": \\"2026-10-11\\",\\n      \\"dueDate\\": \\"2026-10-11\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"12\\",\\n      \\"code\\": \\"PRJ-0012\\",\\n      \\"name\\": \\"파트너 운영 포털 12\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 1320000,\\n      \\"createdAt\\": \\"2026-10-12\\",\\n      \\"dueDate\\": \\"2026-11-12\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": true\\n    },\\n    {\\n      \\"id\\": \\"13\\",\\n      \\"code\\": \\"PRJ-0013\\",\\n      \\"name\\": \\"고객 대시보드 13\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 1430000,\\n      \\"createdAt\\": \\"2026-10-13\\",\\n      \\"dueDate\\": \\"2026-11-13\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"14\\",\\n      \\"code\\": \\"PRJ-0014\\",\\n      \\"name\\": \\"브랜드 리뉴얼 14\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 1540000,\\n      \\"createdAt\\": \\"2026-10-14\\",\\n      \\"dueDate\\": \\"2026-11-14\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"15\\",\\n      \\"code\\": \\"PRJ-0015\\",\\n      \\"name\\": \\"모바일 온보딩 15\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 1650000,\\n      \\"createdAt\\": \\"2026-10-15\\",\\n      \\"dueDate\\": \\"2026-11-15\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"16\\",\\n      \\"code\\": \\"PRJ-0016\\",\\n      \\"name\\": \\"파트너 운영 포털 16\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 1760000,\\n      \\"createdAt\\": \\"2026-10-16\\",\\n      \\"dueDate\\": \\"2026-10-16\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"17\\",\\n      \\"code\\": \\"PRJ-0017\\",\\n      \\"name\\": \\"고객 대시보드 17\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 1870000,\\n      \\"createdAt\\": \\"2026-10-17\\",\\n      \\"dueDate\\": \\"2026-11-17\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"18\\",\\n      \\"code\\": \\"PRJ-0018\\",\\n      \\"name\\": \\"브랜드 리뉴얼 18\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 1980000,\\n      \\"createdAt\\": \\"2026-10-18\\",\\n      \\"dueDate\\": \\"2026-11-18\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"19\\",\\n      \\"code\\": \\"PRJ-0019\\",\\n      \\"name\\": \\"모바일 온보딩 19\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 2090000,\\n      \\"createdAt\\": \\"2026-10-19\\",\\n      \\"dueDate\\": \\"2026-11-19\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"20\\",\\n      \\"code\\": \\"PRJ-0020\\",\\n      \\"name\\": \\"파트너 운영 포털 20\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 2200000,\\n      \\"createdAt\\": \\"2026-10-20\\",\\n      \\"dueDate\\": \\"2026-11-20\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"21\\",\\n      \\"code\\": \\"PRJ-0021\\",\\n      \\"name\\": \\"고객 대시보드 21\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 2310000,\\n      \\"createdAt\\": \\"2026-10-21\\",\\n      \\"dueDate\\": \\"2026-10-21\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"22\\",\\n      \\"code\\": \\"PRJ-0022\\",\\n      \\"name\\": \\"브랜드 리뉴얼 22\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 2420000,\\n      \\"createdAt\\": \\"2026-10-22\\",\\n      \\"dueDate\\": \\"2026-11-22\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"23\\",\\n      \\"code\\": \\"PRJ-0023\\",\\n      \\"name\\": \\"모바일 온보딩 23\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 2530000,\\n      \\"createdAt\\": \\"2026-10-23\\",\\n      \\"dueDate\\": \\"2026-11-23\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": true\\n    },\\n    {\\n      \\"id\\": \\"24\\",\\n      \\"code\\": \\"PRJ-0024\\",\\n      \\"name\\": \\"파트너 운영 포털 24\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 2640000,\\n      \\"createdAt\\": \\"2026-10-24\\",\\n      \\"dueDate\\": \\"2026-11-24\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"25\\",\\n      \\"code\\": \\"PRJ-0025\\",\\n      \\"name\\": \\"고객 대시보드 25\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 2750000,\\n      \\"createdAt\\": \\"2026-10-25\\",\\n      \\"dueDate\\": \\"2026-11-25\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"26\\",\\n      \\"code\\": \\"PRJ-0026\\",\\n      \\"name\\": \\"브랜드 리뉴얼 26\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 2860000,\\n      \\"createdAt\\": \\"2026-10-26\\",\\n      \\"dueDate\\": \\"2026-10-01\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"27\\",\\n      \\"code\\": \\"PRJ-0027\\",\\n      \\"name\\": \\"모바일 온보딩 27\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 2970000,\\n      \\"createdAt\\": \\"2026-10-01\\",\\n      \\"dueDate\\": \\"2026-11-02\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"28\\",\\n      \\"code\\": \\"PRJ-0028\\",\\n      \\"name\\": \\"파트너 운영 포털 28\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 3080000,\\n      \\"createdAt\\": \\"2026-10-02\\",\\n      \\"dueDate\\": \\"2026-11-03\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"29\\",\\n      \\"code\\": \\"PRJ-0029\\",\\n      \\"name\\": \\"고객 대시보드 29\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 3190000,\\n      \\"createdAt\\": \\"2026-10-03\\",\\n      \\"dueDate\\": \\"2026-11-04\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"30\\",\\n      \\"code\\": \\"PRJ-0030\\",\\n      \\"name\\": \\"브랜드 리뉴얼 30\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 3300000,\\n      \\"createdAt\\": \\"2026-10-04\\",\\n      \\"dueDate\\": \\"2026-11-05\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"31\\",\\n      \\"code\\": \\"PRJ-0031\\",\\n      \\"name\\": \\"모바일 온보딩 31\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 3410000,\\n      \\"createdAt\\": \\"2026-10-05\\",\\n      \\"dueDate\\": \\"2026-10-06\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"32\\",\\n      \\"code\\": \\"PRJ-0032\\",\\n      \\"name\\": \\"파트너 운영 포털 32\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 3520000,\\n      \\"createdAt\\": \\"2026-10-06\\",\\n      \\"dueDate\\": \\"2026-11-07\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"33\\",\\n      \\"code\\": \\"PRJ-0033\\",\\n      \\"name\\": \\"고객 대시보드 33\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 3630000,\\n      \\"createdAt\\": \\"2026-10-07\\",\\n      \\"dueDate\\": \\"2026-11-08\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"34\\",\\n      \\"code\\": \\"PRJ-0034\\",\\n      \\"name\\": \\"브랜드 리뉴얼 34\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 3740000,\\n      \\"createdAt\\": \\"2026-10-08\\",\\n      \\"dueDate\\": \\"2026-11-09\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": true\\n    },\\n    {\\n      \\"id\\": \\"35\\",\\n      \\"code\\": \\"PRJ-0035\\",\\n      \\"name\\": \\"모바일 온보딩 35\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 3850000,\\n      \\"createdAt\\": \\"2026-10-09\\",\\n      \\"dueDate\\": \\"2026-11-10\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"36\\",\\n      \\"code\\": \\"PRJ-0036\\",\\n      \\"name\\": \\"파트너 운영 포털 36\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 3960000,\\n      \\"createdAt\\": \\"2026-10-10\\",\\n      \\"dueDate\\": \\"2026-10-11\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"37\\",\\n      \\"code\\": \\"PRJ-0037\\",\\n      \\"name\\": \\"고객 대시보드 37\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 4070000,\\n      \\"createdAt\\": \\"2026-10-11\\",\\n      \\"dueDate\\": \\"2026-11-12\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"38\\",\\n      \\"code\\": \\"PRJ-0038\\",\\n      \\"name\\": \\"브랜드 리뉴얼 38\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 4180000,\\n      \\"createdAt\\": \\"2026-10-12\\",\\n      \\"dueDate\\": \\"2026-11-13\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"39\\",\\n      \\"code\\": \\"PRJ-0039\\",\\n      \\"name\\": \\"모바일 온보딩 39\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 4290000,\\n      \\"createdAt\\": \\"2026-10-13\\",\\n      \\"dueDate\\": \\"2026-11-14\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"40\\",\\n      \\"code\\": \\"PRJ-0040\\",\\n      \\"name\\": \\"파트너 운영 포털 40\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 4400000,\\n      \\"createdAt\\": \\"2026-10-14\\",\\n      \\"dueDate\\": \\"2026-11-15\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"41\\",\\n      \\"code\\": \\"PRJ-0041\\",\\n      \\"name\\": \\"고객 대시보드 41\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 4510000,\\n      \\"createdAt\\": \\"2026-10-15\\",\\n      \\"dueDate\\": \\"2026-10-16\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"42\\",\\n      \\"code\\": \\"PRJ-0042\\",\\n      \\"name\\": \\"브랜드 리뉴얼 42\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 4620000,\\n      \\"createdAt\\": \\"2026-10-16\\",\\n      \\"dueDate\\": \\"2026-11-17\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"43\\",\\n      \\"code\\": \\"PRJ-0043\\",\\n      \\"name\\": \\"모바일 온보딩 43\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 4730000,\\n      \\"createdAt\\": \\"2026-10-17\\",\\n      \\"dueDate\\": \\"2026-11-18\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"44\\",\\n      \\"code\\": \\"PRJ-0044\\",\\n      \\"name\\": \\"파트너 운영 포털 44\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 4840000,\\n      \\"createdAt\\": \\"2026-10-18\\",\\n      \\"dueDate\\": \\"2026-11-19\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"45\\",\\n      \\"code\\": \\"PRJ-0045\\",\\n      \\"name\\": \\"고객 대시보드 45\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 4950000,\\n      \\"createdAt\\": \\"2026-10-19\\",\\n      \\"dueDate\\": \\"2026-11-20\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": true\\n    },\\n    {\\n      \\"id\\": \\"46\\",\\n      \\"code\\": \\"PRJ-0046\\",\\n      \\"name\\": \\"브랜드 리뉴얼 46\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 5060000,\\n      \\"createdAt\\": \\"2026-10-20\\",\\n      \\"dueDate\\": \\"2026-10-21\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"47\\",\\n      \\"code\\": \\"PRJ-0047\\",\\n      \\"name\\": \\"모바일 온보딩 47\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 5170000,\\n      \\"createdAt\\": \\"2026-10-21\\",\\n      \\"dueDate\\": \\"2026-11-22\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"48\\",\\n      \\"code\\": \\"PRJ-0048\\",\\n      \\"name\\": \\"파트너 운영 포털 48\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 5280000,\\n      \\"createdAt\\": \\"2026-10-22\\",\\n      \\"dueDate\\": \\"2026-11-23\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"49\\",\\n      \\"code\\": \\"PRJ-0049\\",\\n      \\"name\\": \\"고객 대시보드 49\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 5390000,\\n      \\"createdAt\\": \\"2026-10-23\\",\\n      \\"dueDate\\": \\"2026-11-24\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"50\\",\\n      \\"code\\": \\"PRJ-0050\\",\\n      \\"name\\": \\"브랜드 리뉴얼 50\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 5500000,\\n      \\"createdAt\\": \\"2026-10-24\\",\\n      \\"dueDate\\": \\"2026-11-25\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"51\\",\\n      \\"code\\": \\"PRJ-0051\\",\\n      \\"name\\": \\"모바일 온보딩 51\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 5610000,\\n      \\"createdAt\\": \\"2026-10-25\\",\\n      \\"dueDate\\": \\"2026-10-01\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"52\\",\\n      \\"code\\": \\"PRJ-0052\\",\\n      \\"name\\": \\"파트너 운영 포털 52\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 5720000,\\n      \\"createdAt\\": \\"2026-10-26\\",\\n      \\"dueDate\\": \\"2026-11-02\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"53\\",\\n      \\"code\\": \\"PRJ-0053\\",\\n      \\"name\\": \\"고객 대시보드 53\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 5830000,\\n      \\"createdAt\\": \\"2026-10-01\\",\\n      \\"dueDate\\": \\"2026-11-03\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"54\\",\\n      \\"code\\": \\"PRJ-0054\\",\\n      \\"name\\": \\"브랜드 리뉴얼 54\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 5940000,\\n      \\"createdAt\\": \\"2026-10-02\\",\\n      \\"dueDate\\": \\"2026-11-04\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"55\\",\\n      \\"code\\": \\"PRJ-0055\\",\\n      \\"name\\": \\"모바일 온보딩 55\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 6050000,\\n      \\"createdAt\\": \\"2026-10-03\\",\\n      \\"dueDate\\": \\"2026-11-05\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"56\\",\\n      \\"code\\": \\"PRJ-0056\\",\\n      \\"name\\": \\"파트너 운영 포털 56\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 6160000,\\n      \\"createdAt\\": \\"2026-10-04\\",\\n      \\"dueDate\\": \\"2026-10-06\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": true\\n    },\\n    {\\n      \\"id\\": \\"57\\",\\n      \\"code\\": \\"PRJ-0057\\",\\n      \\"name\\": \\"고객 대시보드 57\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 6270000,\\n      \\"createdAt\\": \\"2026-10-05\\",\\n      \\"dueDate\\": \\"2026-11-07\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"58\\",\\n      \\"code\\": \\"PRJ-0058\\",\\n      \\"name\\": \\"브랜드 리뉴얼 58\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 6380000,\\n      \\"createdAt\\": \\"2026-10-06\\",\\n      \\"dueDate\\": \\"2026-11-08\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"59\\",\\n      \\"code\\": \\"PRJ-0059\\",\\n      \\"name\\": \\"모바일 온보딩 59\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 6490000,\\n      \\"createdAt\\": \\"2026-10-07\\",\\n      \\"dueDate\\": \\"2026-11-09\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"60\\",\\n      \\"code\\": \\"PRJ-0060\\",\\n      \\"name\\": \\"파트너 운영 포털 60\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 6600000,\\n      \\"createdAt\\": \\"2026-10-08\\",\\n      \\"dueDate\\": \\"2026-11-10\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"61\\",\\n      \\"code\\": \\"PRJ-0061\\",\\n      \\"name\\": \\"고객 대시보드 61\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"high\\",\\n      \\"amount\\": 6710000,\\n      \\"createdAt\\": \\"2026-10-09\\",\\n      \\"dueDate\\": \\"2026-10-11\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"62\\",\\n      \\"code\\": \\"PRJ-0062\\",\\n      \\"name\\": \\"브랜드 리뉴얼 62\\",\\n      \\"customer\\": \\"Nova Lab\\",\\n      \\"owner\\": \\"서하린\\",\\n      \\"department\\": \\"개발\\",\\n      \\"status\\": \\"검토 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 6820000,\\n      \\"createdAt\\": \\"2026-10-10\\",\\n      \\"dueDate\\": \\"2026-11-12\\",\\n      \\"channel\\": \\"파트너\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"63\\",\\n      \\"code\\": \\"PRJ-0063\\",\\n      \\"name\\": \\"모바일 온보딩 63\\",\\n      \\"customer\\": \\"Mono Works\\",\\n      \\"owner\\": \\"민유진\\",\\n      \\"department\\": \\"기획\\",\\n      \\"status\\": \\"완료\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 6930000,\\n      \\"createdAt\\": \\"2026-10-11\\",\\n      \\"dueDate\\": \\"2026-11-13\\",\\n      \\"channel\\": \\"직접\\",\\n      \\"archived\\": false\\n    },\\n    {\\n      \\"id\\": \\"64\\",\\n      \\"code\\": \\"PRJ-0064\\",\\n      \\"name\\": \\"파트너 운영 포털 64\\",\\n      \\"customer\\": \\"Acme Studio\\",\\n      \\"owner\\": \\"김지우\\",\\n      \\"department\\": \\"디자인\\",\\n      \\"status\\": \\"진행 중\\",\\n      \\"priority\\": \\"normal\\",\\n      \\"amount\\": 7040000,\\n      \\"createdAt\\": \\"2026-10-12\\",\\n      \\"dueDate\\": \\"2026-11-14\\",\\n      \\"channel\\": \\"웹\\",\\n      \\"archived\\": false\\n    }\\n  ],\\n  \\"options\\": {\\n    \\"names\\": [\\n      \\"고객 대시보드\\",\\n      \\"브랜드 리뉴얼\\",\\n      \\"모바일 온보딩\\",\\n      \\"파트너 운영 포털\\"\\n    ],\\n    \\"customers\\": [\\n      \\"Acme Studio\\",\\n      \\"Nova Lab\\",\\n      \\"Mono Works\\"\\n    ],\\n    \\"owners\\": [\\n      \\"김지우\\",\\n      \\"서하린\\",\\n      \\"민유진\\"\\n    ],\\n    \\"departments\\": [\\n      \\"디자인\\",\\n      \\"개발\\",\\n      \\"기획\\"\\n    ],\\n    \\"statuses\\": [\\n      \\"진행 중\\",\\n      \\"검토 중\\",\\n      \\"완료\\"\\n    ],\\n    \\"channels\\": [\\n      \\"웹\\",\\n      \\"파트너\\",\\n      \\"직접\\"\\n    ]\\n  }\\n}\\n"}`),"@/sample-data/previews/query-records.schema.json":{path:`query-records.schema.json`,content:`{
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
      "label": "월간 리포트"
    },
    {
      "id": "activity",
      "label": "고객 활동"
    },
    {
      "id": "projects",
      "label": "팀 프로젝트"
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
      "label": "김지우",
      "disabled": false
    },
    {
      "value": "harin",
      "label": "서하린",
      "disabled": false
    },
    {
      "value": "minseo",
      "label": "이민서",
      "disabled": false
    },
    {
      "value": "inactive",
      "label": "비활성 담당자",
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
      "name": "웹사이트 리뉴얼",
      "detail": "디자인 팀"
    },
    {
      "id": "dashboard",
      "name": "고객 대시보드",
      "detail": "제품 팀"
    },
    {
      "id": "mobile",
      "name": "모바일 앱",
      "detail": "개발 팀"
    },
    {
      "id": "brand",
      "name": "브랜드 가이드",
      "detail": "디자인 팀"
    },
    {
      "id": "research",
      "name": "사용자 리서치",
      "detail": "제품 팀"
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
    "workspaceName": "스튜디오 아크미",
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
    "name": "김지우",
    "email": "jiwoo@example.com",
    "bio": "좋은 제품을 함께 만듭니다."
  },
  "team": [
    {
      "name": "김지우",
      "email": "jiwoo@example.com",
      "role": "관리자"
    },
    {
      "name": "서하린",
      "email": "harin@example.com",
      "role": "멤버"
    },
    {
      "name": "민유진",
      "email": "yujin@example.com",
      "role": "뷰어"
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
      "title": "이메일 알림",
      "text": "내가 참여한 프로젝트의 변경 소식"
    },
    {
      "id": "weekly",
      "title": "주간 리포트",
      "text": "팀의 진행 상황을 한 주에 한 번"
    },
    {
      "id": "product",
      "title": "제품 업데이트",
      "text": "새로운 기능과 개선 소식"
    }
  ],
  "permissions": [
    {
      "id": "view",
      "label": "프로젝트 보기"
    },
    {
      "id": "edit",
      "label": "프로젝트 수정"
    },
    {
      "id": "team",
      "label": "팀원 관리"
    },
    {
      "id": "billing",
      "label": "결제 관리"
    }
  ],
  "roles": [
    {
      "value": "관리자",
      "label": "관리자",
      "permissions": [
        "view",
        "edit",
        "team",
        "billing"
      ]
    },
    {
      "value": "멤버",
      "label": "멤버",
      "permissions": [
        "view",
        "edit"
      ]
    },
    {
      "value": "뷰어",
      "label": "뷰어",
      "permissions": [
        "view"
      ]
    }
  ],
  "defaultInviteRole": "멤버",
  "initialPermissionRole": "멤버",
  "currentUserEmail": "jiwoo@example.com",
  "modes": [
    {
      "value": "light",
      "label": "라이트"
    },
    {
      "value": "dark",
      "label": "다크"
    }
  ],
  "densities": [
    {
      "value": "comfortable",
      "label": "편안하게"
    },
    {
      "value": "compact",
      "label": "촘촘하게"
    }
  ],
  "projects": [
    {
      "id": "1",
      "name": "브랜드 리뉴얼",
      "status": "진행 중"
    },
    {
      "id": "2",
      "name": "웹사이트 v2",
      "status": "진행 중"
    },
    {
      "id": "3",
      "name": "고객 인터뷰",
      "status": "진행 중"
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
      "label": "프로젝트",
      "description": "아이디어를 다음 결과로 연결하세요.",
      "subsections": [
        {
          "id": "all",
          "label": "전체 프로젝트"
        },
        {
          "id": "active",
          "label": "진행 중"
        },
        {
          "id": "archived",
          "label": "보관함"
        }
      ],
      "cards": [
        {
          "id": "dashboard",
          "title": "고객 대시보드",
          "description": "디자인 팀 · 진행 중",
          "groupId": "active"
        },
        {
          "id": "brand",
          "title": "브랜드 웹사이트",
          "description": "제품 팀 · 진행 중",
          "groupId": "active"
        },
        {
          "id": "mobile",
          "title": "모바일 앱",
          "description": "개발 팀 · 보관됨",
          "groupId": "archived"
        }
      ]
    },
    {
      "id": "activity",
      "label": "팀 활동",
      "description": "팀이 함께 만든 변화를 확인하세요.",
      "subsections": [
        {
          "id": "all",
          "label": "전체 활동"
        },
        {
          "id": "comments",
          "label": "댓글"
        },
        {
          "id": "changes",
          "label": "변경 내역"
        }
      ],
      "cards": [
        {
          "id": "feedback",
          "title": "디자인 피드백 도착",
          "description": "새로운 의견을 확인하세요.",
          "groupId": "comments"
        },
        {
          "id": "done",
          "title": "이번 주 작업 완료",
          "description": "팀의 진행 상황을 확인하세요.",
          "groupId": "changes"
        }
      ]
    },
    {
      "id": "settings",
      "label": "설정",
      "description": "우리 팀에 맞는 작업 환경을 만드세요.",
      "subsections": [
        {
          "id": "all",
          "label": "전체 설정"
        },
        {
          "id": "general",
          "label": "일반"
        },
        {
          "id": "notifications",
          "label": "알림"
        }
      ],
      "cards": [
        {
          "id": "workspace",
          "title": "워크스페이스 정보",
          "description": "팀에서 사용할 기본 정보입니다.",
          "groupId": "general"
        },
        {
          "id": "notice",
          "title": "알림 수신 설정",
          "description": "필요한 소식만 확인하세요.",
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
      "label": "대시보드",
      "icon": "dashboard",
      "description": "이번 주 완료한 작업이 12개 늘었어요.",
      "value": "24",
      "metricLabel": "진행 중인 작업"
    },
    {
      "id": "projects",
      "label": "프로젝트",
      "icon": "projects",
      "description": "팀의 다음 아이디어를 모으는 공간입니다.",
      "value": "8",
      "metricLabel": "진행 중인 프로젝트"
    },
    {
      "id": "team",
      "label": "팀 멤버",
      "icon": "team",
      "description": "다양한 관점이 더 좋은 제품을 만듭니다.",
      "value": "6",
      "metricLabel": "함께하는 팀원"
    },
    {
      "id": "settings",
      "label": "설정",
      "icon": "settings",
      "description": "워크스페이스를 우리 팀에 맞게 바꿔 보세요.",
      "value": "3",
      "metricLabel": "설정 가능한 항목"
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
      "question": "이 데모는 실제 서비스에 연결되나요?",
      "answer": "기본 예제는 브라우저 메모리에서 동작합니다. 실제 저장과 권한 검증은 서비스의 처리 함수를 연결하세요."
    },
    {
      "id": "theme",
      "question": "컴포넌트의 테마를 바꿀 수 있나요?",
      "answer": "사이트의 조합 패널과 상단 테마 버튼으로 색상과 라이트·다크 모드를 비교할 수 있습니다. 제공 코드는 호스트의 테마 변수를 따릅니다."
    },
    {
      "id": "source",
      "question": "예제 소스는 어디서 확인하나요?",
      "answer": "코드 탭에서 선택한 화면과 공통 구현·화면 틀·CSS·JSON·스키마 여섯 파일을 확인하고 함께 저장하세요."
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
  "description": "파일 선택과 삭제를 확인하세요. 한 번에 1개를 보관합니다."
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
      "name": "김지우",
      "email": "jiwoo@acme.design",
      "role": "관리자",
      "status": "활성"
    },
    {
      "id": "member-1",
      "name": "서하린",
      "email": "harin@acme.design",
      "role": "멤버",
      "status": "활성"
    },
    {
      "id": "member-2",
      "name": "민유진",
      "email": "yujin@acme.design",
      "role": "멤버",
      "status": "초대 중"
    },
    {
      "id": "member-3",
      "name": "이도윤",
      "email": "doyun@acme.design",
      "role": "뷰어",
      "status": "활성"
    },
    {
      "id": "member-4",
      "name": "박서준",
      "email": "seojun@acme.design",
      "role": "멤버",
      "status": "활성"
    },
    {
      "id": "member-5",
      "name": "정수아",
      "email": "sua@acme.design",
      "role": "관리자",
      "status": "활성"
    },
    {
      "id": "member-6",
      "name": "최아린",
      "email": "arin@acme.design",
      "role": "멤버",
      "status": "초대 중"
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
    "name": "Acme 디자인 팀",
    "email": "team@example.com",
    "digest": true,
    "mentions": true,
    "role": "편집자"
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
      "label": "프로젝트",
      "description": "아이디어를 다음 결과로 연결하세요.",
      "subsections": [
        {
          "id": "all",
          "label": "전체 프로젝트"
        },
        {
          "id": "active",
          "label": "진행 중"
        },
        {
          "id": "archived",
          "label": "보관함"
        }
      ],
      "cards": [
        {
          "id": "dashboard",
          "title": "고객 대시보드",
          "description": "디자인 팀 · 진행 중",
          "groupId": "active"
        },
        {
          "id": "brand",
          "title": "브랜드 웹사이트",
          "description": "제품 팀 · 진행 중",
          "groupId": "active"
        },
        {
          "id": "mobile",
          "title": "모바일 앱",
          "description": "개발 팀 · 보관됨",
          "groupId": "archived"
        }
      ]
    },
    {
      "id": "activity",
      "label": "팀 활동",
      "description": "팀이 함께 만든 변화를 확인하세요.",
      "subsections": [
        {
          "id": "all",
          "label": "전체 활동"
        },
        {
          "id": "comments",
          "label": "댓글"
        },
        {
          "id": "changes",
          "label": "변경 내역"
        }
      ],
      "cards": [
        {
          "id": "feedback",
          "title": "디자인 피드백 도착",
          "description": "새로운 의견을 확인하세요.",
          "groupId": "comments"
        },
        {
          "id": "done",
          "title": "이번 주 작업 완료",
          "description": "팀의 진행 상황을 확인하세요.",
          "groupId": "changes"
        }
      ]
    },
    {
      "id": "settings",
      "label": "설정",
      "description": "우리 팀에 맞는 작업 환경을 만드세요.",
      "subsections": [
        {
          "id": "all",
          "label": "전체 설정"
        },
        {
          "id": "general",
          "label": "일반"
        },
        {
          "id": "notifications",
          "label": "알림"
        }
      ],
      "cards": [
        {
          "id": "workspace",
          "title": "워크스페이스 정보",
          "description": "팀에서 사용할 기본 정보입니다.",
          "groupId": "general"
        },
        {
          "id": "notice",
          "title": "알림 수신 설정",
          "description": "필요한 소식만 확인하세요.",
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
  "description": "형식·용량 오류를 확인한 뒤 올바른 파일로 다시 선택하세요."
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
      "label": "프로젝트",
      "value": 64,
      "limit": 100,
      "unit": "개"
    },
    {
      "id": "storage",
      "label": "저장 공간",
      "value": 8,
      "limit": 10,
      "unit": "GB"
    },
    {
      "id": "members",
      "label": "팀 멤버",
      "value": 6,
      "limit": 10,
      "unit": "명"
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
`}};function C(e,t=`Example.tsx`){let n=[],m=new Set;return[{path:t,content:e.replace(/from (["'])(@\/sample-data\/previews\/[^"']+\.json)\1/g,(e,t,i)=>{let a=S[i];if(!a)throw Error(`Missing sample file: `+i);if(!m.has(a.path)){n.push(a),m.add(a.path);let e=S[i.replace(`.samples.json`,`.schema.json`)];e&&!m.has(e.path)&&(n.push(e),m.add(e.path))}return`from `+t+`./`+a.path+t})},...n]}function w(e){let t=e[0].content;for(let n of e.slice(1))if(n.path.endsWith(`.json`)&&!n.path.includes(`.schema.`)){let e=n.path.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`);t=t.replace(RegExp(`import ([A-Za-z_$][\\w$]*) from ["\\']\\./`+e+`["\\'];?`,`g`),(e,t)=>`const `+t+` = `+n.content.trim())}return t}function T({files:n,notify:m,selectedLabel:a,installCommand:c,showQuickStart:p=!0,publicRegistryId:r,showPublicInstall:h=!0}){let g=_.useId(),y=n.some(e=>e.path.endsWith(`.css`)),S=n.find(e=>e.path.endsWith(`Frame.tsx`)),C=n.slice(1).every(e=>e.path.endsWith(`.json`)),T=n.some(e=>e.path.endsWith(`.json`)&&!e.path.includes(`schema`));async function E(e){try{await navigator.clipboard.writeText(e),m(`파일 내용을 복사했습니다.`)}catch{m(`복사가 제한되어 있습니다. 아래 코드에서 직접 선택해 복사해 주세요.`)}}function D(e){return e.path===n[0].path?`TSX`:e.path.endsWith(`.css`)?`전용 CSS`:e.path===S?.path?`공통 화면 틀`:e.path.endsWith(`-shared.tsx`)?`공통 구현`:e.path.endsWith(`.json`)?e.path.includes(`schema`)?`JSON Schema`:n.filter(e=>e.path.endsWith(`.json`)&&!e.path.includes(`schema`)).length>1?e.path:`샘플 JSON`:e.path}return v.jsxs(`section`,{className:`example-code-files`,"aria-labelledby":g+`-title`,children:[v.jsx(`h3`,{id:g+`-title`,children:a?i(a)+i(` 코드`):i(y?`공통 화면 틀·스타일과 함께 사용하기`:T?`TSX와 샘플 JSON을 나누어 사용하기`:`전체 사용 코드`)}),i(a)&&i(v.jsxs(`p`,{children:[u(`첫 TSX는 `),v.jsx(`strong`,{children:i(a)}),u(` 하나의 사용 코드입니다. 우측에서 예제를 바꾸면 이 파일과 코드도 함께 바뀝니다.`)]})),i(r)&&i(h)&&i(v.jsx(x,{itemId:r,entry:n[0].path,onCopy:E})),i(r)&&i(v.jsx(`p`,{children:u(`아래 ‘파일 연결과 실행 방법’은 ZIP 실행 또는 직접 파일을 옮기는 기존 방식입니다. 공개 Registry 설치를 마쳤다면 위 설치 위치와 페이지 연결 코드를 사용하세요.`)})),v.jsx(b,{showQuickStart:p,selectedLabel:a,files:n,installCommand:c,onCopy:E}),v.jsxs(d,{defaultValue:n[0].path,children:[v.jsx(o,{"aria-label":i(`예제 파일 선택`),children:i(n.map(e=>v.jsx(s,{value:e.path,title:i(e.path),children:i(D(e))},e.path)))}),i(n.map(n=>v.jsxs(l,{value:n.path,children:[v.jsxs(`div`,{className:`example-file-heading`,children:[v.jsx(`strong`,{children:i(n.path)}),v.jsx(`span`,{children:n.path.includes(`schema`)?i(`데이터 검증용 선택 파일`):i(`실행에 필요한 파일`)})]}),v.jsxs(`div`,{className:`example-file-actions`,children:[v.jsxs(f,{variant:`outline`,onClick:()=>void E(n.content),children:[v.jsx(t,{"aria-hidden":`true`}),n.path.endsWith(`.tsx`)?i(`TSX`):n.path.endsWith(`.css`)?i(`CSS`):i(D(n)),i(` `),u(`복사`)]}),v.jsxs(f,{variant:`outline`,onClick:()=>function(e){let t=URL.createObjectURL(new Blob([e.content],{type:e.path.endsWith(`.json`)?`application/json;charset=utf-8`:`text/plain;charset=utf-8`})),n=document.createElement(`a`);n.href=t,n.download=e.path,n.click(),window.setTimeout(()=>URL.revokeObjectURL(t),1e3)}(n),children:[v.jsx(e,{"aria-hidden":`true`}),u(`파일 저장`)]})]}),v.jsx(`pre`,{tabIndex:0,"aria-label":i(n.path),children:v.jsx(`code`,{children:n.content})})]},n.path)))]},n[0].path+n.map(e=>e.path).join()),i(T)&&i(C)&&i(v.jsxs(`details`,{children:[v.jsx(`summary`,{children:u(`한 파일로 빠르게 실행하기 · 선택 옵션`)}),v.jsx(`div`,{className:`example-file-actions`,children:v.jsx(f,{variant:`outline`,onClick:()=>void E(w(n)),children:u(`한 파일용 TSX 복사`)})}),v.jsx(`p`,{children:u(`샘플 데이터를 TSX 안에 포함하는 확인용 코드입니다. 기본 사용법은 위의 파일 분리 방식입니다.`)}),v.jsx(`pre`,{tabIndex:0,"aria-label":i(`한 파일용 TSX`),children:v.jsx(`code`,{children:w(n)})})]}))]})}var E={"account-access":[{path:`account-access.samples.json`,content:`{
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
      "label": "최근 7일"
    },
    {
      "id": "30d",
      "label": "최근 30일"
    },
    {
      "id": "90d",
      "label": "최근 90일"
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
      "name": "예제 고객 1",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact0@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "2",
      "name": "예제 고객 2",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact1@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "3",
      "name": "예제 고객 3",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact2@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "4",
      "name": "예제 고객 4",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact3@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "5",
      "name": "예제 고객 5",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact4@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "6",
      "name": "예제 고객 6",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact5@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "7",
      "name": "예제 고객 7",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact6@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "8",
      "name": "예제 고객 8",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact7@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "9",
      "name": "예제 고객 9",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact8@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "10",
      "name": "예제 고객 10",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact9@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "11",
      "name": "예제 고객 11",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact10@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
      "note": ""
    },
    {
      "id": "12",
      "name": "예제 고객 12",
      "company": "Acme Studio",
      "phone": "02-0000-0000",
      "email": "contact11@example.com",
      "owner": "디자인 팀",
      "status": "잠재 고객",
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
      "label": "이름",
      "required": true,
      "kind": "text"
    },
    {
      "key": "email",
      "label": "이메일",
      "required": true,
      "kind": "email"
    },
    {
      "key": "score",
      "label": "점수",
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
      "name": "고객 대시보드 1",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "high",
      "amount": 110000,
      "createdAt": "2026-10-01",
      "dueDate": "2026-11-01",
      "channel": "웹",
      "archived": true
    },
    {
      "id": "2",
      "code": "PRJ-0002",
      "name": "브랜드 리뉴얼 2",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 220000,
      "createdAt": "2026-10-02",
      "dueDate": "2026-11-02",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "3",
      "code": "PRJ-0003",
      "name": "모바일 온보딩 3",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 330000,
      "createdAt": "2026-10-03",
      "dueDate": "2026-11-03",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "4",
      "code": "PRJ-0004",
      "name": "고객 대시보드 4",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 440000,
      "createdAt": "2026-10-04",
      "dueDate": "2026-11-04",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "5",
      "code": "PRJ-0005",
      "name": "브랜드 리뉴얼 5",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "high",
      "amount": 550000,
      "createdAt": "2026-10-05",
      "dueDate": "2026-11-05",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "6",
      "code": "PRJ-0006",
      "name": "모바일 온보딩 6",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 660000,
      "createdAt": "2026-10-06",
      "dueDate": "2026-11-06",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "7",
      "code": "PRJ-0007",
      "name": "고객 대시보드 7",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 770000,
      "createdAt": "2026-10-07",
      "dueDate": "2026-11-07",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "8",
      "code": "PRJ-0008",
      "name": "브랜드 리뉴얼 8",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 880000,
      "createdAt": "2026-10-08",
      "dueDate": "2026-11-08",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "9",
      "code": "PRJ-0009",
      "name": "모바일 온보딩 9",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "high",
      "amount": 990000,
      "createdAt": "2026-10-09",
      "dueDate": "2026-11-09",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "10",
      "code": "PRJ-0010",
      "name": "고객 대시보드 10",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 1100000,
      "createdAt": "2026-10-10",
      "dueDate": "2026-11-10",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "11",
      "code": "PRJ-0011",
      "name": "브랜드 리뉴얼 11",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 1210000,
      "createdAt": "2026-10-11",
      "dueDate": "2026-11-11",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "12",
      "code": "PRJ-0012",
      "name": "모바일 온보딩 12",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 1320000,
      "createdAt": "2026-10-12",
      "dueDate": "2026-11-12",
      "channel": "직접",
      "archived": true
    },
    {
      "id": "13",
      "code": "PRJ-0013",
      "name": "고객 대시보드 13",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "high",
      "amount": 1430000,
      "createdAt": "2026-10-13",
      "dueDate": "2026-11-13",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "14",
      "code": "PRJ-0014",
      "name": "브랜드 리뉴얼 14",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 1540000,
      "createdAt": "2026-10-14",
      "dueDate": "2026-11-14",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "15",
      "code": "PRJ-0015",
      "name": "모바일 온보딩 15",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 1650000,
      "createdAt": "2026-10-15",
      "dueDate": "2026-11-15",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "16",
      "code": "PRJ-0016",
      "name": "고객 대시보드 16",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 1760000,
      "createdAt": "2026-10-16",
      "dueDate": "2026-11-16",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "17",
      "code": "PRJ-0017",
      "name": "브랜드 리뉴얼 17",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "high",
      "amount": 1870000,
      "createdAt": "2026-10-17",
      "dueDate": "2026-11-17",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "18",
      "code": "PRJ-0018",
      "name": "모바일 온보딩 18",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 1980000,
      "createdAt": "2026-10-18",
      "dueDate": "2026-11-18",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "19",
      "code": "PRJ-0019",
      "name": "고객 대시보드 19",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 2090000,
      "createdAt": "2026-10-19",
      "dueDate": "2026-11-19",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "20",
      "code": "PRJ-0020",
      "name": "브랜드 리뉴얼 20",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 2200000,
      "createdAt": "2026-10-20",
      "dueDate": "2026-11-20",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "21",
      "code": "PRJ-0021",
      "name": "모바일 온보딩 21",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "high",
      "amount": 2310000,
      "createdAt": "2026-10-21",
      "dueDate": "2026-11-21",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "22",
      "code": "PRJ-0022",
      "name": "고객 대시보드 22",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 2420000,
      "createdAt": "2026-10-22",
      "dueDate": "2026-11-22",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "23",
      "code": "PRJ-0023",
      "name": "브랜드 리뉴얼 23",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 2530000,
      "createdAt": "2026-10-23",
      "dueDate": "2026-11-23",
      "channel": "파트너",
      "archived": true
    },
    {
      "id": "24",
      "code": "PRJ-0024",
      "name": "모바일 온보딩 24",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 2640000,
      "createdAt": "2026-10-24",
      "dueDate": "2026-11-24",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "25",
      "code": "PRJ-0025",
      "name": "고객 대시보드 25",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "high",
      "amount": 2750000,
      "createdAt": "2026-10-25",
      "dueDate": "2026-11-25",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "26",
      "code": "PRJ-0026",
      "name": "브랜드 리뉴얼 26",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 2860000,
      "createdAt": "2026-10-26",
      "dueDate": "2026-11-01",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "27",
      "code": "PRJ-0027",
      "name": "모바일 온보딩 27",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 2970000,
      "createdAt": "2026-10-01",
      "dueDate": "2026-11-02",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "28",
      "code": "PRJ-0028",
      "name": "고객 대시보드 28",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 3080000,
      "createdAt": "2026-10-02",
      "dueDate": "2026-11-03",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "29",
      "code": "PRJ-0029",
      "name": "브랜드 리뉴얼 29",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "high",
      "amount": 3190000,
      "createdAt": "2026-10-03",
      "dueDate": "2026-11-04",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "30",
      "code": "PRJ-0030",
      "name": "모바일 온보딩 30",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 3300000,
      "createdAt": "2026-10-04",
      "dueDate": "2026-11-05",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "31",
      "code": "PRJ-0031",
      "name": "고객 대시보드 31",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 3410000,
      "createdAt": "2026-10-05",
      "dueDate": "2026-11-06",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "32",
      "code": "PRJ-0032",
      "name": "브랜드 리뉴얼 32",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 3520000,
      "createdAt": "2026-10-06",
      "dueDate": "2026-11-07",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "33",
      "code": "PRJ-0033",
      "name": "모바일 온보딩 33",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "high",
      "amount": 3630000,
      "createdAt": "2026-10-07",
      "dueDate": "2026-11-08",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "34",
      "code": "PRJ-0034",
      "name": "고객 대시보드 34",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 3740000,
      "createdAt": "2026-10-08",
      "dueDate": "2026-11-09",
      "channel": "웹",
      "archived": true
    },
    {
      "id": "35",
      "code": "PRJ-0035",
      "name": "브랜드 리뉴얼 35",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 3850000,
      "createdAt": "2026-10-09",
      "dueDate": "2026-11-10",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "36",
      "code": "PRJ-0036",
      "name": "모바일 온보딩 36",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 3960000,
      "createdAt": "2026-10-10",
      "dueDate": "2026-11-11",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "37",
      "code": "PRJ-0037",
      "name": "고객 대시보드 37",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "high",
      "amount": 4070000,
      "createdAt": "2026-10-11",
      "dueDate": "2026-11-12",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "38",
      "code": "PRJ-0038",
      "name": "브랜드 리뉴얼 38",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 4180000,
      "createdAt": "2026-10-12",
      "dueDate": "2026-11-13",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "39",
      "code": "PRJ-0039",
      "name": "모바일 온보딩 39",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 4290000,
      "createdAt": "2026-10-13",
      "dueDate": "2026-11-14",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "40",
      "code": "PRJ-0040",
      "name": "고객 대시보드 40",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 4400000,
      "createdAt": "2026-10-14",
      "dueDate": "2026-11-15",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "41",
      "code": "PRJ-0041",
      "name": "브랜드 리뉴얼 41",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "high",
      "amount": 4510000,
      "createdAt": "2026-10-15",
      "dueDate": "2026-11-16",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "42",
      "code": "PRJ-0042",
      "name": "모바일 온보딩 42",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 4620000,
      "createdAt": "2026-10-16",
      "dueDate": "2026-11-17",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "43",
      "code": "PRJ-0043",
      "name": "고객 대시보드 43",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 4730000,
      "createdAt": "2026-10-17",
      "dueDate": "2026-11-18",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "44",
      "code": "PRJ-0044",
      "name": "브랜드 리뉴얼 44",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 4840000,
      "createdAt": "2026-10-18",
      "dueDate": "2026-11-19",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "45",
      "code": "PRJ-0045",
      "name": "모바일 온보딩 45",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "high",
      "amount": 4950000,
      "createdAt": "2026-10-19",
      "dueDate": "2026-11-20",
      "channel": "직접",
      "archived": true
    },
    {
      "id": "46",
      "code": "PRJ-0046",
      "name": "고객 대시보드 46",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 5060000,
      "createdAt": "2026-10-20",
      "dueDate": "2026-11-21",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "47",
      "code": "PRJ-0047",
      "name": "브랜드 리뉴얼 47",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 5170000,
      "createdAt": "2026-10-21",
      "dueDate": "2026-11-22",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "48",
      "code": "PRJ-0048",
      "name": "모바일 온보딩 48",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 5280000,
      "createdAt": "2026-10-22",
      "dueDate": "2026-11-23",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "49",
      "code": "PRJ-0049",
      "name": "고객 대시보드 49",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "high",
      "amount": 5390000,
      "createdAt": "2026-10-23",
      "dueDate": "2026-11-24",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "50",
      "code": "PRJ-0050",
      "name": "브랜드 리뉴얼 50",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 5500000,
      "createdAt": "2026-10-24",
      "dueDate": "2026-11-25",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "51",
      "code": "PRJ-0051",
      "name": "모바일 온보딩 51",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 5610000,
      "createdAt": "2026-10-25",
      "dueDate": "2026-11-01",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "52",
      "code": "PRJ-0052",
      "name": "고객 대시보드 52",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 5720000,
      "createdAt": "2026-10-26",
      "dueDate": "2026-11-02",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "53",
      "code": "PRJ-0053",
      "name": "브랜드 리뉴얼 53",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "high",
      "amount": 5830000,
      "createdAt": "2026-10-01",
      "dueDate": "2026-11-03",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "54",
      "code": "PRJ-0054",
      "name": "모바일 온보딩 54",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 5940000,
      "createdAt": "2026-10-02",
      "dueDate": "2026-11-04",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "55",
      "code": "PRJ-0055",
      "name": "고객 대시보드 55",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 6050000,
      "createdAt": "2026-10-03",
      "dueDate": "2026-11-05",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "56",
      "code": "PRJ-0056",
      "name": "브랜드 리뉴얼 56",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 6160000,
      "createdAt": "2026-10-04",
      "dueDate": "2026-11-06",
      "channel": "파트너",
      "archived": true
    },
    {
      "id": "57",
      "code": "PRJ-0057",
      "name": "모바일 온보딩 57",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "high",
      "amount": 6270000,
      "createdAt": "2026-10-05",
      "dueDate": "2026-11-07",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "58",
      "code": "PRJ-0058",
      "name": "고객 대시보드 58",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 6380000,
      "createdAt": "2026-10-06",
      "dueDate": "2026-11-08",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "59",
      "code": "PRJ-0059",
      "name": "브랜드 리뉴얼 59",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 6490000,
      "createdAt": "2026-10-07",
      "dueDate": "2026-11-09",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "60",
      "code": "PRJ-0060",
      "name": "모바일 온보딩 60",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 6600000,
      "createdAt": "2026-10-08",
      "dueDate": "2026-11-10",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "61",
      "code": "PRJ-0061",
      "name": "고객 대시보드 61",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "high",
      "amount": 6710000,
      "createdAt": "2026-10-09",
      "dueDate": "2026-11-11",
      "channel": "웹",
      "archived": false
    },
    {
      "id": "62",
      "code": "PRJ-0062",
      "name": "브랜드 리뉴얼 62",
      "customer": "Nova Lab",
      "owner": "서하린",
      "department": "개발",
      "status": "검토 중",
      "priority": "normal",
      "amount": 6820000,
      "createdAt": "2026-10-10",
      "dueDate": "2026-11-12",
      "channel": "파트너",
      "archived": false
    },
    {
      "id": "63",
      "code": "PRJ-0063",
      "name": "모바일 온보딩 63",
      "customer": "Mono Works",
      "owner": "민유진",
      "department": "기획",
      "status": "완료",
      "priority": "normal",
      "amount": 6930000,
      "createdAt": "2026-10-11",
      "dueDate": "2026-11-13",
      "channel": "직접",
      "archived": false
    },
    {
      "id": "64",
      "code": "PRJ-0064",
      "name": "고객 대시보드 64",
      "customer": "Acme Studio",
      "owner": "김지우",
      "department": "디자인",
      "status": "진행 중",
      "priority": "normal",
      "amount": 7040000,
      "createdAt": "2026-10-12",
      "dueDate": "2026-11-14",
      "channel": "웹",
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
      "title": "새 팀원이 합류했습니다",
      "body": "디자인 팀의 초대가 수락되었습니다. 팀원 목록에서 확인하세요.",
      "date": "2026-11-11 09:00",
      "read": false,
      "category": "team"
    },
    {
      "id": "n2",
      "title": "이번 달 청구서를 확인하세요",
      "body": "Pro 요금제의 청구 내역이 준비되었습니다.",
      "date": "2026-11-10 16:30",
      "read": false,
      "category": "billing"
    },
    {
      "id": "n3",
      "title": "프로젝트 검토 요청",
      "body": "새 화면의 검토 의견을 기다리고 있습니다.",
      "date": "2026-11-10 11:20",
      "read": false,
      "category": "team"
    },
    {
      "id": "n4",
      "title": "서비스 업데이트 안내",
      "body": "검색과 파일 미리보기 기능이 개선되었습니다.",
      "date": "2026-11-09 14:00",
      "read": true,
      "category": "system"
    },
    {
      "id": "n5",
      "title": "결제 완료 안내",
      "body": "이번 기간의 요금제 결제가 완료되었습니다.",
      "date": "2026-11-01 08:00",
      "read": true,
      "category": "billing"
    },
    {
      "id": "n6",
      "title": "팀 설정이 변경되었습니다",
      "body": "워크스페이스 알림 설정을 확인하세요.",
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
      "title": "리뷰가 등록되었습니다.",
      "description": "디자인 팀 · 대시보드",
      "time": "방금"
    }
  ],
  "metrics": [
    {
      "id": "projects",
      "label": "진행 프로젝트",
      "baseValue": 12,
      "scale": true,
      "suffix": "",
      "change": "이전 기간 대비 +2"
    },
    {
      "id": "members",
      "label": "활성 팀원",
      "baseValue": 8,
      "scale": false,
      "suffix": "명",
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
    "name": "디자인 팀",
    "email": "team@example.com",
    "bio": "좋은 제품을 함께 만듭니다."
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
      "name": "예제 프로젝트 1",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "2",
      "name": "예제 프로젝트 2",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "3",
      "name": "예제 프로젝트 3",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "4",
      "name": "예제 프로젝트 4",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "5",
      "name": "예제 프로젝트 5",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "6",
      "name": "예제 프로젝트 6",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "7",
      "name": "예제 프로젝트 7",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "8",
      "name": "예제 프로젝트 8",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "9",
      "name": "예제 프로젝트 9",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "10",
      "name": "예제 프로젝트 10",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "11",
      "name": "예제 프로젝트 11",
      "status": "진행 중",
      "owner": "디자인 팀",
      "email": "team@example.com",
      "note": ""
    },
    {
      "id": "12",
      "name": "예제 프로젝트 12",
      "status": "진행 중",
      "owner": "디자인 팀",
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
  "brand": "우리 서비스",
  "workspaceName": "디자인 팀",
  "navigation": [
    {
      "id": "projects",
      "label": "프로젝트",
      "icon": "Folder",
      "badge": 12
    },
    {
      "id": "customers",
      "label": "고객",
      "icon": "Users",
      "badge": 0
    },
    {
      "id": "settings",
      "label": "설정",
      "icon": "Settings2",
      "badge": 0
    }
  ],
  "groups": {
    "work": {
      "id": "work",
      "label": "업무"
    },
    "workspace": {
      "id": "workspace",
      "label": "워크스페이스"
    },
    "manage": {
      "id": "manage",
      "label": "업무 관리"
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
      "price": "무료",
      "description": "작은 아이디어를 시작하는 개인 작업 공간",
      "features": [
        "프로젝트 3개",
        "팀원 1명",
        "기본 지원"
      ]
    },
    {
      "id": "pro",
      "name": "Pro",
      "price": "₩29,000 / 월",
      "description": "함께 만드는 팀을 위한 작업 공간",
      "features": [
        "프로젝트 30개",
        "팀원 10명",
        "우선 지원"
      ]
    },
    {
      "id": "business",
      "name": "Business",
      "price": "₩99,000 / 월",
      "description": "여러 팀의 운영을 한곳에서 관리",
      "features": [
        "프로젝트 100개",
        "팀원 50명",
        "운영 지원"
      ]
    }
  ],
  "usage": [
    {
      "id": "projects",
      "label": "프로젝트",
      "used": 18,
      "limit": 30,
      "unit": "개"
    },
    {
      "id": "members",
      "label": "팀원",
      "used": 7,
      "limit": 10,
      "unit": "명"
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
      "name": "김지우",
      "email": "jiwoo@example.com",
      "role": "admin",
      "status": "active"
    },
    {
      "id": "editor",
      "name": "서하린",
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
`}]};function D(e,t){return!E[e]||!t.includes(`sampleData.`)||t.includes(`import sampleData from`)?t:t.replace(`"use client"`,`"use client"

import sampleData from "./`+E[e][0].path+`"`)}function O(e,t){return[{path:`Example.tsx`,content:t},...t.includes(`sampleData.`)?E[e]??[]:[]]}function k(e,t=!1,n=!0){return`"use client"

import { useState } from 'react'
${t?``:`import { Checkbox } from '@/components/ui/checkbox'
`}import { SaasDataQueryWorkbench, type SaasQueryRecord } from '@/components/saas-ui-lab/data-query-workbench'

const rows:SaasQueryRecord[]=structuredClone(sampleData.rows) as SaasQueryRecord[]

export default function Example() {
  const [items] = useState(rows)
  const [fail,setFail] = useState(false)
  return <div className="grid gap-4">${t?``:`<label className="flex items-center gap-2"><Checkbox checked={fail} onCheckedChange={checked => setFail(checked === true)}/>조회 실패 예제</label>`}<SaasDataQueryWorkbench
    title={${JSON.stringify(e.title)}}
    items={items}
    currentOwner="김지우"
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
      if(fail){setFail(false);throw Error('조회 실패 예제입니다. 기존 결과와 입력을 유지합니다.')}
      await Promise.resolve()
      console.info('Applied query',query)
    }}
    // Optional onExport(rows,query) connects a server export.
    // Otherwise the block downloads a UTF-8/BOM CSV of visible columns.
    // Connect onDirtyChange to your router's departure guard.
  /></div>
}
`}var A=(...e)=>D(`data-query-workbench`,k(...e));export{C as a,T as i,D as n,x as o,O as r,A as t};