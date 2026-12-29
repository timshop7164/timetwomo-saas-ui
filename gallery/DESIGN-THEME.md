## 2026-11-05 화면에서 디자인 조절하기

사이트 오른쪽 아래 디자인 설정에서 색상·모서리·글꼴·크기·간격·배경·그림자·밝기를 바꿀 수 있습니다. 저장된 기본값은 theme.css 직접 편집을 가리지 않으며, 명시적으로 선택한 옵션만 해당 변수를 덮어씁니다. 디자인 초기화는 사용자 선택값을 제거해 원래 디자인 파일을 다시 따릅니다. 밝기 모드는 초기화 후에도 유지합니다.

다운로드한 theme.css에는 기준 디자인과 선택한 라이트/다크 변수가 함께 들어 있습니다. 실행 ZIP의 src/theme.css를 이 파일로 교체하거나 기존 프로젝트의 메인 CSS에서 가져오세요. 각 예제 TSX·프레임·CSS·필요한 JSON과 의존성은 그대로 필요하며 실제 API 연결을 대신하지 않습니다. 코드 영역은 읽기 편하도록 고정폭 글꼴을 유지합니다. UI는 Pretendard(기본)·SUIT·Noto Sans KR·Noto Serif KR 무료 웹폰트를 선택합니다. 웹폰트 선언과 SIL OFL 공지는 theme.css에 포함되어 복사·다운로드·실행 ZIP에서도 유지됩니다. 파일은 원본 CDN에서 필요할 때 불러오므로 첫 사용에는 인터넷이 필요하고, 연결 실패 시 시스템 글꼴로 대체합니다.

# 디자인을 한 파일에서 바꾸기

공통 디자인의 원본은 **src/theme.css**입니다. 공식 사이트와 다운로드 ZIP 153종이 이 파일을 사용합니다. 설치형 블록은 이 파일을 설치하지 않고 프로젝트의 shadcn 테마를 따릅니다. 화면의 배치·내용·데이터·동작은 TSX에서 관리합니다.

## 처음 수정해 보기

1. 프로젝트를 실행하고 브라우저를 엽니다. 이 저장소는 npm run dev, 실행 ZIP은 npm run dev를 사용합니다. Windows에서는 npm.cmd로 실행해도 됩니다.
2. src/theme.css를 엽니다. :root 아래의 “보통 이 기본 설정부터 수정합니다”를 찾습니다.
3. --theme-primary-light: #171717;을 --theme-primary-light: #1d4ed8;로 바꾸고 저장합니다.
4. 기본 버튼이 파란색으로 바뀌는지 확인합니다. 갤러리에서 다른 색상을 선택했다면 색상을 “기본”으로 돌리세요.
5. --theme-radius: 8px;을 12px로 바꾸면 공통 모서리가 더 둥글어집니다. 갤러리의 모서리는 “테마 기본”으로 선택하세요.
6. --theme-control-height: 36px;을 44px로 바꾸면 기본 버튼·입력창·셀렉트의 높이가 함께 바뀝니다.

수정 전 파일을 저장해 두거나 Git 변경 내역으로 비교하면 쉽게 되돌릴 수 있습니다. 빌드 결과인 public/theme.css, public/r/*.json, dist 폴더를 직접 고치지 마세요. 생성 명령이 다시 덮어씁니다.

## 무엇을 바꾸나요?

| 원하는 변경 | src/theme.css의 설정 | 기본값 |
| --- | --- | --- |
| 밝은 화면 기본 강조색 | --theme-primary-light | #171717 |
| 어두운 화면 기본 강조색 | --theme-primary-dark | #fafafa |
| 강조색 위 글자색 | --theme-primary-text-light / dark | #fafafa / #171717 |
| 글꼴 / 코드 글꼴 | --theme-font-family / mono | 파일의 글꼴 목록 |
| 기준 글자 크기 | --theme-font-size | 14px |
| 간격 배율 | --theme-space-unit | 4px |
| 모서리 / 테두리 | --theme-radius / border-width | 8px / 1px |
| 기본 입력·버튼 높이 | --theme-control-height | 36px |
| 입력·카드·팝업 그림자 | --theme-control-shadow / card-shadow / popup-shadow | 파일의 그림자 값 |
| 배경·글자·선 색상 | --background / foreground / border 등 | :root와 .dark에서 각각 설정 |
| 갤러리 색상 선택지 | --theme-accent-0…4-light / dark | 파일의 팔레트 |

간격은 기존 크기를 4px 기준 비율로 계산하고 글자는 14px 기준 비율로 계산합니다. 따라서 간격을 4.25px로 바꾸면 기존 16px 간격은 17px가 됩니다. 작은 버튼과 큰 버튼은 기본 높이에 비례합니다. 체크박스·라디오·스위치도 입력 크기를 따릅니다.

완성 화면의 세부 색상·그림자도 같은 파일의 세부 팔레트에 모았습니다. 상태색·차트색·장식색은 기본 강조색과 역할이 다르므로 기본 강조색 하나를 바꿔도 전부 같은 색이 되지는 않습니다. 필요한 세부 팔레트도 이 파일에서 수정하세요. 다크 모드에서는 .dark의 배경과 글자색, 밝고 어두운 강조색 위 글자 대비를 함께 확인하세요.

## 기존 프로젝트에 넣기

이 파일은 Tailwind CSS v4용입니다. 기존 프로젝트의 Tailwind 설정과 공통 UI 의존성은 사용 방법 안내를 따릅니다.

이미 shadcn 테마가 있으면 이 단계는 필요하지 않습니다. 블록이 색·배경·모서리·글꼴을 그대로 상속하고, 간격·글자 단계는 `nfunction-tokens.css`(theme.css에서 자동 생성)로 직접 불러옵니다. 아래는 테마가 없는 새 프로젝트나 NFunction 기본 테마를 직접 선택할 때만 따르세요.

1. `timetwomo-saas-ui add saas-ui-theme`으로 설치하거나 공통 디자인 파일 받기를 눌러 프로젝트의 src/theme.css에 저장합니다.
2. 메인 CSS에서 Tailwind import 다음에 @import "./theme.css";를 한 번 추가합니다. 메인 CSS가 src/app/globals.css라면 @import "../theme.css";처럼 실제 위치에 맞춥니다.
3. 메인 CSS를 앱 시작 파일에서 한 번 불러옵니다. 실행 ZIP은 이미 연결되어 있습니다.
4. 기존 프로젝트의 :root, .dark, @theme에서 같은 변수를 나중에 다시 정의하면 그 값이 우선할 수 있습니다. 중복을 확인하고 프로젝트의 디자인 기준에 맞게 합칩니다.

새 레지스트리 항목의 파일 경로는 src/theme.css입니다. src를 사용하지 않는 프로젝트는 설치 결과를 확인해 원하는 위치로 옮기고 import 경로를 맞춥니다. 다시 설치할 때 이미 수정한 테마를 덮어쓸지 묻는다면 자신의 디자인 변경을 먼저 비교하세요.

갤러리의 “테마 CSS 복사”는 공통 원문과 선택한 색상·모서리를 함께 제공합니다. 전체 내용을 theme.css로 저장하고 메인 CSS에서 한 번 불러오는 방식입니다. 외부 프로젝트의 다크 모드 전환은 해당 프로젝트에서 .dark 클래스를 관리합니다.

## 파일 사이의 관계

- src/theme.css: 사람이 수정하는 공통 디자인 원본과 Tailwind 연결, 기본 UI 크기 연결.
- src/components/saas-ui-lab/nfunction-tokens.css: 블록용 보조 토큰. theme.css에서 생성하며 직접 고치지 않습니다.
- src/styles.css: Tailwind와 테마 import, 앱 기본 스타일.
- 각 화면의 CSS: 화면 배치와 테마 변수 사용. 예: padding: var(--space-16).
- src/components/ui/*.tsx: Button·Input·Select 등 기본 구조·상태·접근성.
- 학습·완성 예제 TSX: 기본 요소 조합과 데이터·사용자 동작.
- src/lib/theme-preferences.ts: 갤러리 선택 상태. 실제 색상·기본 모서리는 CSS 변수를 참조합니다.
- public/theme.css, public/r/*.json, 실행 ZIP: 원본으로부터 생성되는 배포 결과.

## 적용 범위와 확인할 점

일반적인 색상·글꼴·간격·모서리·그림자·입력 크기 변경에는 TSX를 수정할 필요가 없습니다. 요소 순서, 새 메뉴, 입력 항목, 데이터 흐름, API 연결 등은 TSX 작업입니다. 화면별로 명시한 크기·컴포넌트 props·진행률 같은 데이터 수치와 반응형 분기점은 해당 화면의 설정을 따릅니다. 모든 숫자를 하나의 배율로 바꾸지는 않습니다.

아주 큰 글자나 입력 높이, 다른 글꼴로 바꿀 때는 320px·375px 모바일과 데스크톱에서 긴 제목·팝업·달력을 확인하세요. 공통 변수 연결이 임의의 모든 디자인을 자동으로 재배치한다는 뜻은 아닙니다.

## 새 요소를 만들 때

먼저 기존 공통 UI를 가져오고 text-foreground, bg-primary, rounded-lg 같은 의미 있는 클래스를 사용합니다. 화면 전용 CSS의 간격은 --space-N, 글자는 --font-N, 모서리는 --radius를 사용합니다. 새 디자인 값이 필요하면 theme.css에 역할을 설명하는 변수를 추가합니다. TSX에 새 색상 코드나 고정 모서리를 반복해서 넣지 마세요.

## 생성과 검사

- npm run starter:build: 공개 테마와 실행 ZIP 생성.
- npm run build: 레지스트리·ZIP·일반 앱 빌드.
- npm run build:gallery: 계정 기능 없는 갤러리 빌드.
- npm test: 배포 원본 일치 등 자동 검사.
- npm run test:theme-ui: 테마 파일만 실제로 바꾸어 화면 반영 확인. 실행 중 src/theme.css를 잠시 바꾸고 복원하므로 다른 빌드·화면 검사와 동시에 실행하지 마세요.
- npm run test:ui: 기존 기능 전체 브라우저 검사.

각 ZIP은 독립된 복사본입니다. 한 ZIP의 테마를 수정해도 다른 ZIP이나 원본 저장소에는 자동 반영되지 않습니다.

## 2026-11-05 포인트 컬러 확장

포인트 컬러는 총 12색입니다. 기존 0–6번(기본·보라·파랑·초록·로즈·주황·청록)을 보존하고 7–11번에 슬레이트·인디고·하늘색·빨강·앰버를 추가했습니다. 각 색의 라이트/다크 값은 --theme-accent-N-light/dark로 정의하고, theme-preferences.ts는 CSS 변수만 참조합니다. 기본 버튼/hover 글자 대비 4.5:1 이상을 단위 검사하며, 실제 브라우저에서 기본 버튼 4.5:1·포커스 기준 색/배경 3:1 이상도 확인합니다. 공통 theme.css와 다운로드·실행 ZIP·레지스트리는 같은 색 정의를 사용합니다.
