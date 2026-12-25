export type Pair = { vi: string; en: string }

export type LearnCode = { file: string; excerpt: string }

export type LearnDiagram = {
  caption: Pair
  steps: Pair[]
}

export type LearnFact = {
  name: Pair
  use: Pair
  why: Pair
}

export type LearnSection = {
  heading: Pair
  body: Pair
  code?: LearnCode
  diagram?: LearnDiagram
  facts?: LearnFact[]
}

export type LearnLesson = {
  id: string
  order: number
  minutes: number
  title: Pair
  goal: Pair
  sections: LearnSection[]
  practice: Pair[]
}

export type LearnLessonCard = Pick<LearnLesson, "id" | "order" | "minutes" | "title" | "goal">

export const LEARN_LESSONS: LearnLesson[] = [
  {
    id: "ho-so",
    order: 1,
    minutes: 20,
    title: { vi: "Savin là một hồ sơ phần mềm", en: "Savin as a software case file" },
    goal: {
      vi: "Hiểu bài toán Savin giải, ranh giới của dự án, và cách đọc một app như một hệ thống.",
      en: "See the problem Savin solves, the project's boundaries, and how to read an app as a system.",
    },
    sections: [
      {
        heading: { vi: "Bài toán", en: "The problem" },
        body: {
          vi: "Savin là ngân hàng mẫu. Người dùng chọn loại hình tiết kiệm, sửa lãi suất giả, gửi góp khi có tiền, tái tục, rồi so vài kịch bản. Số liệu là giả lập. Mục tiêu học không phải thuộc lãi suất, mà hiểu một sản phẩm phần mềm: yêu cầu, dữ liệu vào, quy tắc, kết quả ra.",
          en: "Savin is a sample bank. A user picks a savings product, edits a sample rate, adds money when they have it, rolls over, then compares scenarios. Figures are simulated. The learning goal is not memorizing rates. It is seeing a software product: requirements, inputs, rules, outputs.",
        },
      },
      {
        heading: { vi: "Ranh giới", en: "Boundaries" },
        body: {
          vi: "Dự án nằm trong d:\\savin. Không import Maths, không gọi API Maths, không dùng cookie Maths. Lớp học này cũng đứng riêng: trang giả lập vẫn mở cho mọi người; giáo trình chỉ mở cho admin và người được mời. Tách lớp như vậy là một bài về phân quyền.",
          en: "The project lives in d:\\savin. It does not import Maths, call Maths APIs, or use Maths cookies. This course is also separate: the simulator stays public; lessons open only for an admin or an invited learner. That split is a lesson in authorization.",
        },
      },
      {
        heading: { vi: "Cách đọc một hồ sơ", en: "How to read a case file" },
        body: {
          vi: "Đọc theo năm câu. Ai dùng? Họ làm gì? Dữ liệu nằm ở đâu? Quy tắc nào biến dữ liệu thành kết quả? Chỗ nào giao diện, chỗ nào máy chủ? Mỗi bài sau trả lời một phần. Đừng bắt đầu bằng việc nhớ tên hàm. Hãy lần theo một việc người dùng làm, ví dụ bấm Chạy giả lập.",
          en: "Read with five questions. Who uses it? What do they do? Where does data live? Which rules turn data into a result? What is UI, and what is the server? Each later lesson answers one part. Do not start by memorizing function names. Follow one user action, such as pressing Run simulation.",
        },
      },
    ],
    practice: [
      {
        vi: "Mở trang giả lập, chạy một kịch bản, rồi viết bốn ô: vào, quy tắc, ra, chỗ lưu.",
        en: "Open the simulator, run one scenario, then write four boxes: input, rules, output, storage.",
      },
    ],
  },
  {
    id: "cay-thu-muc",
    order: 2,
    minutes: 25,
    title: { vi: "Cây thư mục và vì sao chia như vậy", en: "The folder tree and why it is split this way" },
    goal: {
      vi: "Nhìn cây thư mục như bản đồ trách nhiệm, không như danh sách file.",
      en: "See the folder tree as a map of responsibilities, not a list of files.",
    },
    sections: [
      {
        heading: { vi: "Một gốc triển khai", en: "One deploy root" },
        body: {
          vi: "Vercel lấy Root Directory là app. Vì vậy mã chạy được phải nằm dưới app/: giao diện, API, server, dữ liệu local. Thư mục .cursor/rules giữ quy tắc đã chốt cho người viết code. Tách như vậy để một lần build chỉ cần một gốc.",
          en: "Vercel uses app as the Root Directory. Runnable code therefore lives under app/: UI, API, server, local data. .cursor/rules keeps locked rules for authors. The split lets one build start from one root.",
        },
        code: {
          file: "app/",
          excerpt: "app/src        giao diện React\napp/src/lib    quy tắc và cầu nối\napp/server     phiên, kho, điều phối API\napp/api        hàm Vercel, mỗi file một cửa\napp/data       store.json khi không có Neon\n.cursor/rules  quy tắc đã chốt",
        },
      },
      {
        heading: { vi: "Vì sao src/lib/interest đứng riêng", en: "Why src/lib/interest stands alone" },
        body: {
          vi: "dates.ts lo lịch và vài phép ngày. money.ts lo làm tròn đồng và định dạng tiền. products.ts lo danh mục, lãi mẫu và bậc thang. simulate.ts ghép chúng thành máy tính theo ngày. Tách file nhỏ để test được máy tính mà không cần trình duyệt.",
          en: "dates.ts handles the calendar and a few date helpers. money.ts rounds dong and formats money. products.ts holds the catalog, sample rates, and ladder tiers. simulate.ts joins them into a daily engine. Small files let the engine be tested without a browser.",
        },
      },
      {
        heading: { vi: "Vì sao có cả server và api", en: "Why both server and api exist" },
        body: {
          vi: "Local, Vite gọi server/dev.ts. Production, mỗi file api/*.ts là một hàm Vercel. Cả hai cùng gọi dispatch() trong server/dispatch.ts. Một bộ não, hai cửa vào. Đó là cách tránh viết logic đăng nhập hai lần.",
          en: "Locally, Vite calls server/dev.ts. In production, each api/*.ts file is a Vercel function. Both call dispatch() in server/dispatch.ts. One brain, two doors. That avoids writing login logic twice.",
        },
        code: {
          file: "app/api/auth/me.ts",
          excerpt: 'import { vercel } from "../../server/vercel.js"\n\nexport default vercel("me")',
        },
      },
    ],
    practice: [
      {
        vi: "Vẽ cây app/ trên giấy. Với mỗi nhánh, viết một câu: nhánh này được phép biết gì.",
        en: "Draw the app/ tree on paper. For each branch, write one sentence: what this branch is allowed to know.",
      },
    ],
  },
  {
    id: "ngon-ngu-du-lieu",
    order: 3,
    minutes: 30,
    title: { vi: "Ngôn ngữ, dữ liệu, và vì sao chọn", en: "Languages, data, and why they were chosen" },
    goal: {
      vi: "Biết Savin viết bằng gì, dữ liệu nằm ở đâu, và mỗi chỗ cất phục vụ việc gì.",
      en: "Know what Savin is written in, where data lives, and what each store is for.",
    },
    sections: [
      {
        heading: { vi: "Ngôn ngữ không đứng một mình", en: "A language does not stand alone" },
        body: {
          vi: "Savin là web app. Trình duyệt hiểu HTML, CSS và JavaScript. Người viết dùng TypeScript để có kiểu dữ liệu. Vite chuyển TypeScript sang JavaScript; npm run build còn chạy tsc để kiểm kiểu. Máy chủ cũng viết TypeScript, chạy trên Node.js. Form và máy tính lãi dùng chung kiểu SimulateInput. API lưu kịch bản nhận bản nháp form, không tự chạy máy tính lãi. Bài sau gọi tên cách viết code: module, hàm, và component.",
          en: "Savin is a web app. The browser understands HTML, CSS, and JavaScript. Authors write TypeScript for types. Vite turns TypeScript into JavaScript; npm run build also runs tsc to typecheck. The server is also TypeScript, running on Node.js. The form and the interest engine share the SimulateInput shape. The scenario API stores the form draft and does not run the interest engine. The next lesson names the writing method: modules, functions, and components.",
        },
        facts: [
          {
            name: { vi: "HTML", en: "HTML" },
            use: { vi: "index.html có thẻ #root", en: "index.html holds the #root node" },
            why: { vi: "Trình duyệt cần một trang gốc để gắn ứng dụng", en: "The browser needs a root page to attach the app" },
          },
          {
            name: { vi: "CSS", en: "CSS" },
            use: { vi: "index.css vẽ điện thoại và máy tính", en: "index.css lays out phone and desktop" },
            why: { vi: "Không cần thêm thư viện giao diện", en: "No extra UI library is required" },
          },
          {
            name: { vi: "TypeScript", en: "TypeScript" },
            use: { vi: "Logic trong src, server và api; giao diện còn CSS", en: "Logic in src, server, and api; layout also uses CSS" },
            why: { vi: "Kiểu bắt lỗi sớm: ngày ISO, loại hình, kết quả giả lập", en: "Types catch mistakes early: ISO dates, products, simulation results" },
          },
          {
            name: { vi: "React 19", en: "React 19" },
            use: { vi: "Trang và state form", en: "Pages and form state" },
            why: { vi: "Sửa ô nhập thì giao diện vẽ lại", en: "Editing a field redraws the page" },
          },
          {
            name: { vi: "React Router", en: "React Router" },
            use: { vi: "/gia-lap, /hoc, /quan-tri", en: "/gia-lap, /hoc, /quan-tri" },
            why: { vi: "Mỗi việc của người dùng là một đường dẫn", en: "Each user task is a path" },
          },
          {
            name: { vi: "Node.js", en: "Node.js" },
            use: { vi: "API, cookie, băm mật khẩu", en: "API, cookies, password hashing" },
            why: { vi: "Cùng ngôn ngữ với giao diện, chạy được trên Vercel", en: "Same language as the UI, and it runs on Vercel" },
          },
          {
            name: { vi: "SQL", en: "SQL" },
            use: { vi: "Neon khi có DATABASE_URL", en: "Neon when DATABASE_URL is set" },
            why: { vi: "Nhiều người cùng lưu tài khoản và kịch bản", en: "Many people can store accounts and scenarios together" },
          },
          {
            name: { vi: "JSON", en: "JSON" },
            use: { vi: "store.json, payload kịch bản, chuỗi { vi, en }", en: "store.json, scenario payloads, { vi, en } strings" },
            why: { vi: "Dễ đọc và dễ gửi qua HTTP", en: "Easy to read and to send over HTTP" },
          },
        ],
      },
      {
        heading: { vi: "Vì sao bộ này khớp việc Savin làm", en: "Why this set fits the work Savin does" },
        body: {
          vi: "Mỗi ngôn ngữ nhận một việc. HTML dựng trang gốc. CSS xếp điện thoại và máy tính, không thêm thư viện giao diện vì app còn nhỏ. TypeScript giữ hợp đồng: ngày ISO, loại hình, SimulateInput. React vẽ lại khi form đổi. Node.js chạy API, cookie, và băm mật khẩu bằng cùng TypeScript với giao diện, rồi đưa lên Vercel. SQL trên Neon giữ nhiều người, khóa, và quan hệ. JSON gửi bản nháp form, store.json, và chuỗi { vi, en }. Máy tính lãi chạy trên trình duyệt. API lưu kịch bản, không tính lại lãi. Cùng một hình dạng dữ liệu, hai chỗ chạy.",
          en: "Each language takes one job. HTML builds the root page. CSS lays out phone and desktop, with no UI library because the app is still small. TypeScript keeps the contract: ISO dates, products, SimulateInput. React redraws when the form changes. Node.js runs the API, cookies, and password hashing in the same TypeScript as the UI, then ships to Vercel. SQL on Neon holds many people, keys, and relations. JSON carries the form draft, store.json, and { vi, en } strings. The interest engine runs in the browser. The API saves a scenario and does not recompute interest. Same data shape, two places to run.",
        },
      },
      {
        heading: { vi: "Vite là công cụ, không phải ngôn ngữ", en: "Vite is a tool, not a language" },
        body: {
          vi: "npm run dev mở cổng 5174. Vite chuyển TypeScript sang JavaScript, gắn React, và nhét API vào cùng cổng. npm run build chạy tsc -b để kiểm kiểu, rồi vite build đóng gói file tĩnh. npm test chạy máy tính lãi không cần trình duyệt. Tách lệnh như vậy để học từng lớp: chuyển mã, chạy, kiểm.",
          en: "npm run dev opens port 5174. Vite turns TypeScript into JavaScript, attaches React, and puts the API on the same port. npm run build runs tsc -b to typecheck, then vite build packs static files. npm test runs the interest engine without a browser. Separate commands let you learn each layer: transform, run, check.",
        },
      },
      {
        heading: { vi: "Năm chỗ cất dữ liệu", en: "Five places data lives" },
        body: {
          vi: "Không phải mọi dữ liệu đều vào cơ sở dữ liệu. Bản nháp form chỉ nằm trên RAM trình duyệt. Chế độ ngôn ngữ nằm localStorage, khóa savin.viewMode. Phiên đăng nhập nằm cookie savin_session. Tài khoản, kịch bản và lời mời nằm Neon, hoặc store.json khi chưa có DATABASE_URL. Nội dung bài học nằm learn-content.ts trên máy chủ. Giả lập lãi không ghi sổ ngân hàng: cùng đầu vào thì cùng kết quả trên trình duyệt. Bài cấu trúc cơ sở dữ liệu sẽ mở bốn bảng, khóa chính, và khóa ngoại.",
          en: "Not all data goes into a database. The form draft lives only in browser RAM. Language mode lives in localStorage under savin.viewMode. The sign-in session lives in the savin_session cookie. Accounts, scenarios, and invites live in Neon, or in store.json when DATABASE_URL is empty. Lesson text lives in learn-content.ts on the server. Interest simulation does not write a bank ledger: same input, same result in the browser. The database-structure lesson opens the four tables, primary keys, and foreign keys.",
        },
        diagram: {
          caption: { vi: "Dữ liệu đi đâu", en: "Where data goes" },
          steps: [
            { vi: "Trình duyệt giữ bản nháp form trên RAM", en: "The browser keeps the form draft in RAM" },
            { vi: "localStorage giữ VI / EN / VI–EN", en: "localStorage keeps VI / EN / VI–EN" },
            { vi: "Cookie HttpOnly giữ phiên, JavaScript không đọc được", en: "An HttpOnly cookie keeps the session; JavaScript cannot read it" },
            { vi: "API hỏi Neon hoặc store.json", en: "The API asks Neon or store.json" },
            { vi: "Bài học chỉ trả về sau khi kiểm tra quyền", en: "Lessons are returned only after an access check" },
          ],
        },
      },
      {
        heading: { vi: "Bí mật không nằm trong dữ liệu thường", en: "Secrets are not stored as ordinary data" },
        body: {
          vi: "Mật khẩu tài khoản thường chỉ lưu bản băm scrypt. Đăng nhập admin so ADMIN_PASSWORD; dòng user của admin vẫn có một bản băm ngẫu nhiên, nhưng đăng nhập không dùng bản băm đó. Mã mời chỉ lưu bản băm SHA-256. SESSION_SECRET, DATABASE_URL, ADMIN_PASSWORD nằm biến môi trường, không commit. File .env không lên GitHub. Đây là bài về phân loại dữ liệu: dữ liệu nghiệp vụ, dữ liệu phiên, và bí mật vận hành.",
          en: "A normal account password is stored only as a scrypt hash. Admin sign-in compares ADMIN_PASSWORD; the admin user row still has a random hash, but sign-in does not use that hash. Invite tokens are stored only as SHA-256 hashes. SESSION_SECRET, DATABASE_URL, and ADMIN_PASSWORD live in environment variables and are not committed. .env does not go to GitHub. This is a lesson in data classes: business data, session data, and operational secrets.",
        },
      },
    ],
    practice: [
      {
        vi: "Mở DevTools. Tìm localStorage savin.viewMode. Đổi EN rồi tải lại trang. Giải thích vì sao bản nháp form không nằm cùng chỗ đó.",
        en: "Open DevTools. Find localStorage savin.viewMode. Switch to EN and reload. Explain why the form draft is not stored in the same place.",
      },
    ],
  },
  {
    id: "cach-viet",
    order: 4,
    minutes: 30,
    title: { vi: "Cách Savin viết code: module, hàm, component", en: "How Savin writes code: modules, functions, components" },
    goal: {
      vi: "Gọi đúng phương pháp Savin đang dùng, và thấy vì sao repo không viết theo class.",
      en: "Name the method Savin actually uses, and see why this repo is not written as classes.",
    },
    sections: [
      {
        heading: { vi: "Ba lớp viết, không có class", en: "Three writing layers, no class" },
        body: {
          vi: "Savin chia việc theo module. Mỗi file xuất hàm, kiểu, hoặc component. Giao diện là component React: hàm nhận props, trả JSX. Nghiệp vụ là hàm và type: simulate nhận SimulateInput, trả SimulateResult. Máy chủ cũng là hàm: dispatch, listScenarios, readSession. Kho là bảng và khóa. Trong app không có class, không có kế thừa, không có đối tượng mang phương thức. Đọc code bằng cách hỏi: file này xuất gì, hàm này nhận gì, trả gì.",
          en: "Savin splits work by module. Each file exports a function, a type, or a component. The UI is a React component: a function that takes props and returns JSX. Domain logic is functions and types: simulate takes SimulateInput and returns SimulateResult. The server is also functions: dispatch, listScenarios, readSession. The store is tables and keys. The app has no class, no inheritance, and no object that carries methods. Read code by asking: what does this file export, what does this function take, what does it return.",
        },
        facts: [
          {
            name: { vi: "Module", en: "Module" },
            use: { vi: "Một file, một trách nhiệm", en: "One file, one responsibility" },
            why: { vi: "dates.ts lo lịch; money.ts lo đồng; simulate.ts ghép lại", en: "dates.ts owns the calendar; money.ts owns dong; simulate.ts joins them" },
          },
          {
            name: { vi: "Hàm", en: "Function" },
            use: { vi: "Nhận đầu vào, trả kết quả", en: "Take input, return a result" },
            why: { vi: "simulate, asInput, dispatch đọc được như hợp đồng", en: "simulate, asInput, and dispatch read as contracts" },
          },
          {
            name: { vi: "Type", en: "Type" },
            use: { vi: "Hình dạng dữ liệu", en: "The shape of data" },
            why: { vi: "ProductId và SimulateInput bắt lỗi trước khi chạy", en: "ProductId and SimulateInput catch mistakes before running" },
          },
          {
            name: { vi: "Component", en: "Component" },
            use: { vi: "Hàm trả giao diện", en: "A function that returns UI" },
            why: { vi: "SimulatePage giữ draft; ScenarioForm nhận draft và onChange", en: "SimulatePage holds draft; ScenarioForm receives draft and onChange" },
          },
        ],
      },
      {
        heading: { vi: "Type là hợp đồng giữa các file", en: "A type is a contract between files" },
        body: {
          vi: "ProductId không phải chữ tự do. Nó là một trong chín tên loại hình. SimulateInput gom đúng các trường máy tính cần. ScenarioDraft thêm name để lưu. asInput cắt name trước khi gọi simulate. Form được phép có dữ liệu thừa. Máy tính chỉ nhận hợp đồng của nó. Đó là ranh giới kiểu, không phải một đối tượng SavingsAccount.",
          en: "ProductId is not free text. It is one of nine product names. SimulateInput gathers exactly the fields the engine needs. ScenarioDraft adds name for saving. asInput strips name before calling simulate. The form may carry extra data. The engine accepts only its contract. That is a type boundary, not a SavingsAccount object.",
        },
        code: {
          file: "app/src/lib/interest/products.ts",
          excerpt: "export type ProductId =\n  | \"demand\"\n  | \"termEnd\"\n  | \"termPrepaid\"\n  | \"termMonthly\"\n  | \"termQuarterly\"\n  | \"online\"\n  | \"ladder\"\n  | \"accumulate\"\n  | \"compound\"",
        },
      },
      {
        heading: { vi: "Component giữ state, hàm tính kết quả", en: "A component holds state; a function computes the result" },
        body: {
          vi: "SimulatePage là component. Nó giữ draft trong useState. Mỗi lần sửa form, ScenarioForm gọi onChange với bản nháp mới. React vẽ lại. useMemo gọi asInput rồi simulate. Nút Rút hôm nay đổi đầu vào, không mở một phép tính riêng. State thuộc giao diện. Phép tính thuộc hàm.",
          en: "SimulatePage is a component. It keeps draft in useState. Each form edit makes ScenarioForm call onChange with a new draft. React redraws. useMemo calls asInput, then simulate. Withdraw today changes the input; it does not open a separate formula. State belongs to the UI. Calculation belongs to the function.",
        },
        diagram: {
          caption: { vi: "Một lần sửa form", en: "One form edit" },
          steps: [
            { vi: "ScenarioForm nhận draft và onChange", en: "ScenarioForm receives draft and onChange" },
            { vi: "Người dùng sửa ô, onChange gửi draft mới", en: "The user edits a field; onChange sends a new draft" },
            { vi: "SimulatePage ghi draft mới vào useState", en: "SimulatePage writes the new draft into useState" },
            { vi: "asInput lấy đúng SimulateInput", en: "asInput picks exactly SimulateInput" },
            { vi: "simulate trả SimulateResult", en: "simulate returns SimulateResult" },
            { vi: "LedgerTable vẽ rows", en: "LedgerTable draws rows" },
          ],
        },
        code: {
          file: "app/src/pages/SimulatePage.tsx",
          excerpt: "  const result = useMemo(() => (ran ? simulate(asInput(draft)) : null), [draft, ran])",
        },
      },
      {
        heading: { vi: "simulate nhìn từ ngoài là hàm thuần", en: "From the outside, simulate is a pure function" },
        body: {
          vi: "Cùng SimulateInput thì cùng SimulateResult. Hàm không đọc cookie, không ghi Neon, không đụng form. Bên trong, walkDays sửa một sổ Book theo từng ngày: thêm lot, cộng lãi, ghi dòng. Book là bản ghi dữ liệu, không phải class Account có method deposit(). Vòng ngày là lệnh tuần tự trên bản ghi đó. Cửa vào và cửa ra vẫn là hàm.",
          en: "The same SimulateInput yields the same SimulateResult. The function does not read a cookie, write Neon, or touch the form. Inside, walkDays edits a Book day by day: add a lot, add interest, write a row. Book is a data record, not an Account class with a deposit() method. The day loop is sequential commands on that record. The door in and the door out are still a function.",
        },
        code: {
          file: "app/src/lib/interest/simulate.ts",
          excerpt: "export function simulate(raw: SimulateInput): SimulateResult {\n  const input = normalize(raw)",
        },
      },
      {
        heading: { vi: "Vì sao không viết class SavingsAccount", en: "Why there is no SavingsAccount class" },
        body: {
          vi: "Một class SavingsAccount sẽ gom số dư, gửi, rút, tính lãi vào một đối tượng. Savin tách khác: form giữ bản nháp, simulate tính từ đầu vào, API lưu payload, bảng scenarios giữ hàng. Cùng một kịch bản đi qua nhiều chỗ, mỗi chỗ một việc. Hàm thuần dễ test bằng npm test, không cần trình duyệt. Component dễ vẽ lại khi state đổi. Bảng dễ nối bằng khóa. Ghép class vào cả ba lớp sẽ trộn giao diện, phép tính, và kho.",
          en: "A SavingsAccount class would gather balance, deposit, withdrawal, and interest into one object. Savin splits differently: the form holds a draft, simulate computes from input, the API stores a payload, the scenarios table keeps a row. The same scenario passes through several places, each with one job. A pure function is easy to test with npm test, without a browser. A component redraws when state changes. A table joins by keys. Putting a class across all three layers would mix UI, calculation, and storage.",
        },
      },
      {
        heading: { vi: "Máy chủ cũng viết bằng hàm", en: "The server is also written as functions" },
        body: {
          vi: "dispatch nhận route, cookie, body. Mỗi nhánh gọi một hàm kho. scenarios.post lấy user từ cookie, rồi insertScenario. Không có class ScenarioService. File api/scenarios.ts chỉ mở cửa Vercel vào cùng dispatch. Một bộ não, hai cửa vào, như bài cây thư mục đã nói.",
          en: "dispatch receives the route, cookie, and body. Each branch calls one store function. scenarios.post takes the user from the cookie, then insertScenario. There is no ScenarioService class. api/scenarios.ts only opens the Vercel door into the same dispatch. One brain, two doors, as the folder-tree lesson said.",
        },
        code: {
          file: "app/server/dispatch.ts",
          excerpt: "  if (route === \"scenarios.post\") {\n    const user = await actor(input.cookie)\n    if (!user) return { status: 401, body: { error: \"auth\" } }",
        },
      },
    ],
    practice: [
      {
        vi: "Mở SimulatePage.tsx và simulate.ts. Với mỗi file, viết ba dòng: đây là component hay hàm, nhận gì, trả gì.",
        en: "Open SimulatePage.tsx and simulate.ts. For each file, write three lines: is this a component or a function, what does it take, what does it return.",
      },
      {
        vi: "Tìm trong app xem có class không. Nếu không có, giải thích kịch bản giả lập đi qua những hàm và bảng nào. Số liệu giả lập, không dùng để gửi tiền thật.",
        en: "Search app for a class. If there is none, explain which functions and tables a simulated scenario passes through. Figures are simulated, not for a real deposit.",
      },
    ],
  },
  {
    id: "luong-chay",
    order: 5,
    minutes: 35,
    title: { vi: "Sơ đồ luồng chạy của Savin", en: "Savin runtime flow diagrams" },
    goal: {
      vi: "Hình dung bốn luồng chính: mở trang, giả lập, đăng nhập lưu kịch bản, và vào lớp học.",
      en: "Picture four main flows: opening a page, simulating, signing in to save a scenario, and entering the course.",
    },
    sections: [
      {
        heading: { vi: "Mở trang", en: "Opening a page" },
        body: {
          vi: "Mọi lần mở Savin đều đi cùng một cửa. HTML tải trước. React gắn vào #root. LocaleProvider đọc savin.viewMode từ localStorage. AccountProvider gắn App ngay, rồi mới gọi GET /api/auth/me. App chọn trang theo đường dẫn trước khi phiên trả về. Nếu cookie thiếu hoặc sai, GET /api/auth/me trả user: null, không trả lỗi. Menu khách hiện trước, rồi cập nhật khi phiên về.",
          en: "Every Savin visit uses the same door. HTML loads first. React attaches to #root. LocaleProvider reads savin.viewMode from localStorage. AccountProvider mounts App at once, then calls GET /api/auth/me. App picks a page from the path before the session returns. If the cookie is missing or wrong, GET /api/auth/me returns user: null, not an error. The guest menu shows first, then updates when the session returns.",
        },
        diagram: {
          caption: { vi: "Luồng mở trang", en: "Page-open flow" },
          steps: [
            { vi: "Trình duyệt tải index.html", en: "The browser loads index.html" },
            { vi: "main.tsx gắn React vào #root", en: "main.tsx attaches React to #root" },
            { vi: "LocaleProvider đọc savin.viewMode", en: "LocaleProvider reads savin.viewMode" },
            { vi: "AccountProvider gắn App; App chọn trang theo đường dẫn", en: "AccountProvider mounts App; App picks the page from the path" },
            { vi: "AccountProvider gọi GET /api/auth/me", en: "AccountProvider calls GET /api/auth/me" },
            { vi: "Cookie hợp lệ thì có user; learnAccess đúng khi là admin hoặc đã được mời; không đăng nhập thì user = null", en: "A valid cookie yields a user; learnAccess is true for an admin or an invited learner; signed out, user = null" },
            { vi: "Menu cập nhật theo user và learnAccess", en: "The menu updates from user and learnAccess" },
          ],
        },
      },
      {
        heading: { vi: "Một lần giả lập", en: "One simulation" },
        body: {
          vi: "Giả lập không gọi API lãi. Form sửa draft trên RAM. asInput bỏ tên kịch bản. simulate chuẩn hóa rồi đi đúng một trong ba cửa: không kỳ hạn, tất toán trước đáo hạn đầu, hoặc chạy từng kỳ. Kết quả là bảng từng ngày. LedgerTable đọc result.rows; trang giả lập đọc phần còn lại của SimulateResult.",
          en: "Simulation does not call an interest API. The form edits a draft in RAM. asInput drops the scenario name. simulate normalizes, then takes exactly one of three doors: demand, early settlement before first maturity, or period-by-period term. The result is a day ledger. LedgerTable reads result.rows; the simulate page reads the rest of SimulateResult.",
        },
        diagram: {
          caption: { vi: "Luồng giả lập", en: "Simulation flow" },
          steps: [
            { vi: "ScenarioForm sửa draft", en: "ScenarioForm edits the draft" },
            { vi: "asInput lấy đúng SimulateInput", en: "asInput picks exactly SimulateInput" },
            { vi: "simulate gọi normalize", en: "simulate calls normalize" },
            { vi: "Một cửa: không kỳ hạn thì runDemand", en: "One door: demand goes to runDemand" },
            { vi: "Một cửa: tất toán sớm thì xem trước kỳ hạn, rồi tính lại theo lãi không kỳ hạn", en: "One door: early settlement previews the term, then recalculates at the demand rate" },
            { vi: "Một cửa: còn lại thì runTerm, tái tục nếu còn lần", en: "One door: otherwise runTerm, rolling over while periods remain" },
            { vi: "LedgerTable vẽ bảng từng ngày", en: "LedgerTable draws the day ledger" },
          ],
        },
      },
      {
        heading: { vi: "Đăng nhập và lưu kịch bản", en: "Sign-in and saving a scenario" },
        body: {
          vi: "Chưa đăng nhập vẫn giả lập được. Lưu thì cần phiên. Trình duyệt gửi email và mật khẩu. Tài khoản thường: máy chủ kiểm scrypt trên bản băm đã lưu. Admin: máy chủ so ADMIN_PASSWORD. Rồi máy chủ đặt cookie. Khi lưu, máy chủ lấy userId từ cookie, không lấy từ trình duyệt tự khai. Payload là bản nháp form.",
          en: "A signed-out user can still simulate. Saving needs a session. The browser sends email and password. For a normal account, the server checks scrypt against the stored hash. For admin, the server compares ADMIN_PASSWORD. Then the server sets the cookie. When saving, the server takes userId from the cookie, not from a browser claim. The payload is the form draft.",
        },
        diagram: {
          caption: { vi: "Luồng đăng nhập rồi lưu", en: "Sign-in then save" },
          steps: [
            { vi: "Người dùng gửi email và mật khẩu", en: "The user sends email and password" },
            { vi: "POST /api/auth/login", en: "POST /api/auth/login" },
            { vi: "Tài khoản thường kiểm scrypt; admin so ADMIN_PASSWORD", en: "A normal account checks scrypt; admin compares ADMIN_PASSWORD" },
            { vi: "Trả Set-Cookie savin_session", en: "The response sets savin_session" },
            { vi: "POST /api/scenarios kèm cookie", en: "POST /api/scenarios with the cookie" },
            { vi: "Kho ghi payload gắn userId từ phiên", en: "The store writes the payload with userId from the session" },
          ],
        },
      },
      {
        heading: { vi: "Vào lớp học", en: "Entering the course" },
        body: {
          vi: "Admin tạo lời mời, kho chỉ giữ hash, link hiện một lần. Người nhận mở /hoc/moi/token, đăng nhập hoặc đăng ký, rồi nhận lời mời. Quyền học gắn vào tài khoản. GET /api/learn/lessons chỉ trả bài khi phiên là admin hoặc đã được mời. Ẩn menu chưa phải khóa cửa.",
          en: "Admin creates an invite; the store keeps only the hash; the link is shown once. The recipient opens /hoc/moi/token, signs in or registers, then accepts. Course access binds to the account. GET /api/learn/lessons returns lessons only when the session is admin or invited. Hiding a menu is not a lock.",
        },
        diagram: {
          caption: { vi: "Luồng lời mời", en: "Invite flow" },
          steps: [
            { vi: "Admin tạo lời mời và sao chép link", en: "Admin creates an invite and copies the link" },
            { vi: "Người nhận mở /hoc/moi/token", en: "The recipient opens /hoc/moi/token" },
            { vi: "Đăng nhập hoặc đăng ký, giữ next về đúng link", en: "Sign in or register, keeping next on that link" },
            { vi: "POST /api/learn/redeem gắn learnAccess", en: "POST /api/learn/redeem binds learnAccess" },
            { vi: "GET /api/learn/lessons kiểm tra quyền rồi mới trả bài", en: "GET /api/learn/lessons checks access before returning lessons" },
          ],
        },
      },
    ],
    practice: [
      {
        vi: "Chọn một luồng ở trên. Mở DevTools tab Mạng, làm đúng việc đó, rồi đánh số từng request theo sơ đồ.",
        en: "Pick one flow above. Open the Network tab, do that job, then number each request against the diagram.",
      },
    ],
  },
  {
    id: "thuat-toan",
    order: 6,
    minutes: 40,
    title: { vi: "Thuật toán Savin dùng để giải bài gì", en: "Which Savin algorithms solve which problems" },
    goal: {
      vi: "Gắn mỗi thuật toán với một bài toán cụ thể, không học tên gọi rời.",
      en: "Tie each algorithm to a concrete problem, rather than learning names in isolation.",
    },
    sections: [
      {
        heading: { vi: "Lịch và tiền", en: "Calendar and money" },
        body: {
          vi: "Ngày lưu dạng YYYY-MM-DD để so chuỗi đã đúng thứ tự thời gian. addMonths cộng tháng lịch: ngày 31 sang tháng ngắn thì lấy ngày cuối tháng, kể cả 29/2 năm nhuận. dailyInterest nhân số dư với lãi suất năm, chia 100, chia 365, rồi Math.round, 0,5 lên, vì đơn vị nhỏ nhất là đồng. Bảng từng kỳ cộng các dòng đã làm tròn.",
          en: "Dates are stored as YYYY-MM-DD so string comparison already follows time order. addMonths adds calendar months: day 31 into a short month becomes the last day, including 29 February in a leap year. dailyInterest multiplies the balance by the annual percent, divides by 100, divides by 365, then Math.round, with 0.5 going up, because the smallest unit is the dong. The day ledger sums already-rounded rows.",
        },
        code: {
          file: "app/src/lib/interest/dates.ts",
          excerpt: "date.setUTCDate(1)\ndate.setUTCMonth(date.getUTCMonth() + months)\nconst last = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate()\ndate.setUTCDate(Math.min(day, last))",
        },
      },
      {
        heading: { vi: "Vòng ngày thay cho công thức đóng", en: "A day loop instead of a closed formula" },
        body: {
          vi: "P(1+r)^n chỉ đúng khi một khoản, một lãi suất, một kỳ đúng năm. Savin cho gửi góp lệch ngày, rút giữa kỳ, lãi tháng, tái tục. Mỗi sự kiện đổi số dư. walkDays chạy cửa sổ nửa mở [from, to): ngày gửi có lãi, ngày tất toán hoặc đáo hạn không tính lãi. Lãi ngày thường tính trên số dư sau sự kiện. Riêng nhận lãi trước, chỉ phần gốc chưa được ứng lãi mới vào cơ sở tính. Chậm hơn với máy, nhưng từng dòng đọc được.",
          en: "P(1+r)^n is only right for one sum, one rate, and a one-year period. Savin allows irregular deposits, mid-term withdrawals, monthly interest, and rollover. Each event changes the balance. walkDays runs a half-open window [from, to): the deposit day earns, the settlement or maturity day does not. Daily interest usually uses the balance after those events. For prepaid interest, only principal that was not prepaid enters the daily base. Slower for the machine, but each row can be read.",
        },
        diagram: {
          caption: { vi: "Một ngày trong sổ", en: "One day on the book" },
          steps: [
            { vi: "Áp dụng gửi, rút, trả lãi trong ngày", en: "Apply deposits, withdrawals, and payouts that day" },
            { vi: "Lấy số dư sau sự kiện", en: "Take the balance after those events" },
            { vi: "Nếu bậc thang, chọn lãi theo cả số dư", en: "If tiered, choose the rate from the whole balance" },
            { vi: "Tính lãi ngày trên cơ sở sau sự kiện, làm tròn đồng; nhận lãi trước thì chỉ phần chưa ứng", en: "Compute daily interest on the post-event base and round to the dong; prepaid uses only the uncovered slice" },
            { vi: "Ghi một dòng bảng", en: "Write one ledger row" },
          ],
        },
      },
      {
        heading: { vi: "FIFO, chia tỷ lệ, bậc thang", en: "FIFO, proportional split, tiers" },
        body: {
          vi: "Mỗi lần gửi tạo một lot. Rút lấy lot cũ trước, tức FIFO, để phần rút tính đúng số ngày đã nằm trên sổ. Khi chia lãi đã làm tròn cho nhiều lot, các phần làm tròn riêng, lot cuối nhận phần còn lại để tổng khớp. ladderRate sắp bậc theo from rồi chọn bậc cao nhất mà số dư đạt tới; lãi mới áp cho toàn bộ số dư trong ngày đó.",
          en: "Each deposit creates a lot. A withdrawal takes the oldest lot first, FIFO, so the slice earns for the actual days it stayed. When already-rounded interest is split across lots, each share is rounded and the last lot takes the remainder so the total matches. ladderRate sorts tiers by from, then picks the highest tier the balance reaches; the new rate applies to the whole balance that day.",
        },
        code: {
          file: "app/src/lib/interest/simulate.ts",
          excerpt: "const lot = book.lots[0]\n    const slice = Math.min(left, lot.amount)",
        },
        facts: [
          {
            name: { vi: "FIFO lots", en: "FIFO lots" },
            use: { vi: "Rút một phần", en: "Partial withdrawal" },
            why: { vi: "Khoản gửi trước bị lấy trước", en: "The earlier deposit is taken first" },
          },
        ],
      },
      {
        heading: { vi: "Chuẩn hóa đầu vào", en: "Normalizing input" },
        body: {
          vi: "Form có thể gửi số lẻ, khoản không dương, hoặc ngày lộn xộn. normalize làm tròn đồng, bỏ khoản không hợp lệ, xếp theo ngày, cùng ngày thì gửi trước rút sau, kẹp rolloverTimes trong 0..12. Máy tính không tin form một cách mù quáng. Đây là thuật toán làm sạch dữ liệu trước khi tính.",
          en: "A form may send fractional amounts, non-positive moves, or unsorted dates. normalize rounds dong, drops invalid moves, sorts by date, runs deposits before withdrawals on the same day, and clamps rolloverTimes to 0..12. The engine does not trust the form blindly. This is a data-cleaning algorithm before computation.",
        },
        code: {
          file: "app/src/lib/interest/simulate.ts",
          excerpt: ".sort((left, right) => compareIso(left.date, right.date) || (left.kind === \"in\" ? -1 : 1))",
        },
      },
      {
        heading: { vi: "Thuật toán bảo mật", en: "Security algorithms" },
        body: {
          vi: "scrypt với salt làm chậm việc đoán mật khẩu. HMAC-SHA256 ký cookie: sửa một ký tự thì chữ ký sai. SHA-256 băm mã mời: lộ kho vẫn không dựng lại link. timingSafeEqual so khớp không để lộ bí mật qua thời gian. randomBytes và randomUUID tạo mã khó đoán. Mỗi thuật toán giải một việc: cất mật khẩu, giữ phiên, giữ lời mời, tạo định danh.",
          en: "scrypt with a salt slows password guessing. HMAC-SHA256 signs the cookie: one changed character breaks the signature. SHA-256 hashes the invite token: a leaked store still cannot rebuild the link. timingSafeEqual compares without leaking a secret through timing. randomBytes and randomUUID make hard-to-guess values. Each algorithm has one job: store a password, keep a session, keep an invite, create an id.",
        },
        facts: [
          {
            name: { vi: "scrypt", en: "scrypt" },
            use: { vi: "Băm mật khẩu", en: "Hash passwords" },
            why: { vi: "Lộ kho vẫn không ra mật khẩu gốc", en: "A leaked store still does not reveal the password" },
          },
          {
            name: { vi: "HMAC-SHA256", en: "HMAC-SHA256" },
            use: { vi: "Ký cookie phiên", en: "Sign the session cookie" },
            why: { vi: "Cookie bị sửa thì bị từ chối", en: "A tampered cookie is rejected" },
          },
          {
            name: { vi: "SHA-256", en: "SHA-256" },
            use: { vi: "Băm mã mời", en: "Hash invite tokens" },
            why: { vi: "Kho không giữ link gốc", en: "The store does not keep the raw link" },
          },
        ],
      },
    ],
    practice: [
      {
        vi: "Chọn một thuật toán. Viết ba dòng: bài toán, đầu vào, đầu ra. Rồi chỉ đúng hàm trong code.",
        en: "Pick one algorithm. Write three lines: problem, input, output. Then point to the function in the code.",
      },
    ],
  },
  {
    id: "khoi-dong",
    order: 7,
    minutes: 25,
    title: { vi: "Từ index.html đến cây React", en: "From index.html to the React tree" },
    goal: {
      vi: "Theo dõi chương trình bắt đầu ở trình duyệt, rồi hiểu Provider là gì.",
      en: "Follow program start in the browser, then understand what a Provider is.",
    },
    sections: [
      {
        heading: { vi: "Điểm vào", en: "The entry" },
        body: {
          vi: "Trình duyệt tải trang, gặp thẻ #root, rồi chạy main.tsx. createRoot gắn React vào DOM. BrowserRouter đọc đường dẫn. LocaleProvider giữ VI / EN / VI–EN. AccountProvider hỏi /api/auth/me. App nằm trong cùng là bản đồ trang.",
          en: "The browser loads the page, finds #root, then runs main.tsx. createRoot attaches React to the DOM. BrowserRouter reads the path. LocaleProvider holds VI / EN / VI–EN. AccountProvider asks /api/auth/me. App inside is the page map.",
        },
        code: {
          file: "app/src/main.tsx",
          excerpt: "createRoot(document.getElementById(\"root\")!).render(\n  <StrictMode>\n    <BrowserRouter>\n      <LocaleProvider>\n        <AccountProvider>\n          <App />\n        </AccountProvider>\n      </LocaleProvider>\n    </BrowserRouter>\n  </StrictMode>,\n)",
        },
      },
      {
        heading: { vi: "Provider là hộp dùng chung", en: "A Provider is a shared box" },
        body: {
          vi: "Nhiều trang cần biết đang xem tiếng nào, và đã đăng nhập chưa. Nếu mỗi trang tự hỏi lại, code lặp và lệch nhau. Context đặt giá trị ở gốc cây. Trang con gọi useLocale() hoặc useAccount(). Đó là state dùng chung, khác với state của một form.",
          en: "Many pages need the current language and whether someone is signed in. If each page asked again, code would drift. Context places the value at the tree root. A child calls useLocale() or useAccount(). That is shared state, different from one form's state.",
        },
      },
      {
        heading: { vi: "StrictMode", en: "StrictMode" },
        body: {
          vi: "StrictMode không đổi giao diện người dùng thấy. Ở máy lập trình, React có thể gọi effect hai lần để lộ chỗ effect không sạch. AccountProvider gọi /api/auth/me trong useEffect, và dùng cờ cancel để lần gọi cũ không ghi đè lần mới.",
          en: "StrictMode does not change what a user sees. In development, React may run an effect twice to expose unclean effects. AccountProvider calls /api/auth/me in useEffect, and uses a cancel flag so an older call cannot overwrite a newer one.",
        },
      },
    ],
    practice: [
      {
        vi: "Mở main.tsx. Đánh số thứ tự từ ngoài vào trong. Giải thích nếu đảo LocaleProvider và AccountProvider thì chuyện gì xảy ra.",
        en: "Open main.tsx. Number the wrappers from outside in. Explain what happens if LocaleProvider and AccountProvider swap places.",
      },
    ],
  },
  {
    id: "dinh-tuyen",
    order: 8,
    minutes: 25,
    title: { vi: "Đường dẫn, trang, và lớp vỏ", en: "Paths, pages, and the shell" },
    goal: {
      vi: "Hiểu router chọn trang, Shell giữ thanh chung, và vì sao menu lớp học bị ẩn.",
      en: "See how the router picks a page, how Shell keeps the shared bar, and why the course link is hidden.",
    },
    sections: [
      {
        heading: { vi: "App chỉ là bản đồ", en: "App is only a map" },
        body: {
          vi: "App.tsx không tính lãi. Nó khai báo path và trang: /gia-lap, /so-sanh, /dang-nhap, /quan-tri, /hoc. Đường lạ rơi vào trang báo không có trang này. Tách bản đồ khỏi nội dung trang giúp thêm /hoc mà không đụng máy tính lãi.",
          en: "App.tsx does not compute interest. It declares a path and a page: /gia-lap, /so-sanh, /dang-nhap, /quan-tri, /hoc. An unknown path falls through to the missing-page message. Separating the map from page content lets /hoc be added without touching the interest engine.",
        },
        code: {
          file: "app/src/App.tsx",
          excerpt: '<Route path="/gia-lap" element={<SimulatePage />} />\n...\n<Route path="/hoc" element={<LearnHomePage />} />\n<Route path="/hoc/moi/:token" element={<LearnInvitePage />} />',
        },
      },
      {
        heading: { vi: "Shell là khung", en: "Shell is the frame" },
        body: {
          vi: "Mọi trang ngân hàng đi qua Shell: tên Savin, menu, nút ngôn ngữ, menu tài khoản, dòng nhắc số liệu giả lập. Trang quản trị và lớp học vẫn nằm trong Shell, nhưng có bố cục riêng bên trong. Khung chung giữ cảm giác một sản phẩm.",
          en: "Every bank page goes through Shell: the Savin name, menu, language switch, account menu, and the simulated-figures banner. Admin and course pages still sit in Shell, with their own inner layout. The shared frame keeps one product feel.",
        },
      },
      {
        heading: { vi: "Ẩn menu chưa phải khóa cửa", en: "Hiding a menu is not a lock" },
        body: {
          vi: "Shell chỉ hiện Học khi user.learnAccess đúng. Đó là lịch sự giao diện. Người biết đường dẫn vẫn gõ /hoc được. Khóa thật nằm ở API: không có quyền thì máy chủ không trả nội dung bài. Bài sau về đăng nhập sẽ gặp lại ý này.",
          en: "Shell shows Learn only when user.learnAccess is true. That is interface courtesy. Someone who knows the path can still type /hoc. The real lock is the API: without access the server does not return lesson content. The login lesson returns to this idea.",
        },
      },
    ],
    practice: [
      {
        vi: "Liệt kê mọi path trong App.tsx. Đánh dấu path nào công khai, path nào cần đăng nhập, path nào cần lời mời.",
        en: "List every path in App.tsx. Mark which are public, which need sign-in, and which need an invite.",
      },
    ],
  },
  {
    id: "form-gia-lap",
    order: 9,
    minutes: 30,
    title: { vi: "Form, state, và một lần chạy giả lập", en: "Form, state, and one simulation run" },
    goal: {
      vi: "Theo một lần bấm Chạy giả lập từ ô nhập đến bảng kết quả.",
      en: "Follow one Run simulation click from the input fields to the result table.",
    },
    sections: [
      {
        heading: { vi: "Draft là bản nháp trên máy người dùng", en: "A draft is a client-side sketch" },
        body: {
          vi: "SimulatePage giữ draft trong useState. Mỗi lần sửa form, ScenarioForm gọi onChange với bản nháp mới. React vẽ lại. Máy tính lãi chưa chạy trên máy chủ. Giả lập là hàm thuần trên trình duyệt: cùng đầu vào thì cùng kết quả.",
          en: "SimulatePage keeps draft in useState. Each form edit makes ScenarioForm call onChange with a new draft. React redraws. The interest engine does not run on the server. Simulation is a pure function in the browser: same input, same result.",
        },
        code: {
          file: "app/src/pages/SimulatePage.tsx",
          excerpt: "const [draft, setDraft] = useState<ScenarioDraft>(() => loaded ?? freshDraft(productFromQuery(params.get(\"sp\"))))\n...\nconst result = useMemo(() => (ran ? simulate(asInput(draft)) : null), [draft, ran])",
        },
      },
      {
        heading: { vi: "asInput cắt phần giao diện", en: "asInput strips the UI extras" },
        body: {
          vi: "ScenarioDraft có thêm name để lưu kịch bản. simulate() không cần tên. asInput() lấy đúng các trường SimulateInput. Đây là bài về ranh giới kiểu: form được phép có dữ liệu thừa; máy tính chỉ nhận hợp đồng của nó.",
          en: "ScenarioDraft also has name for saving. simulate() does not need the name. asInput() picks exactly the SimulateInput fields. This is a lesson in type boundaries: a form may carry extra data; the engine accepts only its contract.",
        },
        code: {
          file: "app/src/lib/scenario.ts",
          excerpt: "export function asInput(draft: ScenarioDraft): SimulateInput {\n  return {\n    product: draft.product,\n    termMonths: draft.termMonths,\n    annualRate: draft.annualRate,\n    ...\n    settle: draft.settle,\n    minBalance: draft.minBalance,\n  }\n}",
        },
      },
      {
        heading: { vi: "Nút Rút hôm nay", en: "The withdraw-today button" },
        body: {
          vi: "Nút này không gọi API ngân hàng. Nó đặt asOfDate thành hôm nay, settle thành true, rồi để useMemo chạy lại simulate. Hiểu nút như đổi đầu vào, không như một phép tính riêng, giúp đọc code đúng.",
          en: "This button does not call a bank API. It sets asOfDate to today and settle to true, then lets useMemo run simulate again. Reading the button as an input change, not a separate formula, is the correct reading.",
        },
      },
    ],
    practice: [
      {
        vi: "Đổi lãi suất trên form. Ghi lại draft.annualRate đổi, asInput truyền gì, simulate trả interestPaid nào.",
        en: "Change the rate on the form. Record how draft.annualRate changes, what asInput passes, and which interestPaid simulate returns.",
      },
    ],
  },
  {
    id: "may-tinh",
    order: 10,
    minutes: 35,
    title: { vi: "Cửa vào của máy tính lãi", en: "The interest engine doorway" },
    goal: {
      vi: "Đọc hàm simulate() như một bộ rẽ nhánh, trước khi đi vào vòng từng ngày.",
      en: "Read simulate() as a branch table before entering the day loop.",
    },
    sections: [
      {
        heading: { vi: "Chuẩn hóa trước khi tính", en: "Normalize before computing" },
        body: {
          vi: "simulate() gọi normalize() trước. Số tiền làm tròn đồng. Khoản gửi/rút không dương bị bỏ. Cùng ngày thì gửi trước, rút sau. rolloverTimes kẹp trong 0..12. Máy tính từ chối tin dữ liệu form một cách mù quáng.",
          en: "simulate() calls normalize() first. Amounts round to dong. Non-positive moves drop out. On the same day, deposits run before withdrawals. rolloverTimes is clamped to 0..12. The engine does not trust form data blindly.",
        },
        code: {
          file: "app/src/lib/interest/simulate.ts",
          excerpt: "export function simulate(raw: SimulateInput): SimulateResult {\n  const input = normalize(raw)\n  const payout = payoutOf(input.product, input.onlinePayout)\n  const demandLike = input.product === \"demand\" || input.termMonths === 0\n  const firstMaturity = demandLike ? null : addMonths(input.startDate, input.termMonths)\n  const early = Boolean(input.settle && firstMaturity && compareIso(input.asOfDate, firstMaturity) < 0)",
        },
      },
      {
        heading: { vi: "Ba cửa", en: "Three doors" },
        body: {
          vi: "Nếu không kỳ hạn, đi runDemand. Nếu tất toán trước ngày đáo hạn đầu, máy chạy một bản xem trước theo kỳ hạn, rồi tính lại cả kỳ theo lãi không kỳ hạn, rồi thu hồi lãi đã trả. Còn lại đi runTerm. Đọc if theo thứ tự này trước khi đọc vòng ngày.",
          en: "Demand goes to runDemand. Settling before the first maturity runs a term preview, then recalculates the period at the demand rate, then claws back paid interest. Everything else goes to runTerm. Read these ifs in this order before reading the day loop.",
        },
      },
      {
        heading: { vi: "Hợp đồng kết quả", en: "The result contract" },
        body: {
          vi: "SimulateResult trả rows từng ngày, tổng gửi, tổng rút, lãi, số dư còn, tiền nhận, ngày đáo hạn đầu, cờ tất toán sớm. Giao diện chỉ đọc hợp đồng này. Nếu thêm cột, sửa hợp đồng rồi mới sửa bảng.",
          en: "SimulateResult returns day rows, total in, total out, interest, remaining balance, cash, first maturity, and the early-settlement flag. The UI only reads this contract. To add a column, change the contract, then the table.",
        },
      },
    ],
    practice: [
      {
        vi: "Với ba đầu vào: không kỳ hạn; có kỳ hạn tất toán sớm; có kỳ hạn giữ đến đáo hạn. Viết cửa nào trong simulate() được chọn.",
        en: "For three inputs — demand; term with early settle; term held to maturity — write which door in simulate() is chosen.",
      },
    ],
  },
  {
    id: "lich-va-dong",
    order: 11,
    minutes: 30,
    title: { vi: "Lịch, đồng, và làm tròn", en: "Calendar, dong, and rounding" },
    goal: {
      vi: "Hiểu vì sao tiền và ngày không dùng số thực và Date địa phương một cách tùy tiện.",
      en: "See why money and dates should not casually use floating days and local Date.",
    },
    sections: [
      {
        heading: { vi: "Ngày là chuỗi ISO", en: "A date is an ISO string" },
        body: {
          vi: "Savin lưu ngày dạng YYYY-MM-DD. parseIso dựng Date theo UTC để tránh lệch múi giờ. addMonths cộng tháng lịch: ngày 31 sang tháng ngắn thì lấy ngày cuối tháng. So sánh hai ngày bằng so chuỗi, vì định dạng này xếp đúng thứ tự thời gian.",
          en: "Savin stores dates as YYYY-MM-DD. parseIso builds a UTC Date to avoid timezone drift. addMonths adds calendar months: day 31 into a short month becomes the month's last day. Two dates compare as strings, because this format already sorts in time order.",
        },
        code: {
          file: "app/src/lib/interest/dates.ts",
          excerpt: "export function addMonths(iso: string, months: number): string {\n  const date = parseIso(iso)\n  const day = date.getUTCDate()\n  date.setUTCDate(1)\n  date.setUTCMonth(date.getUTCMonth() + months)\n  const last = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate()\n  date.setUTCDate(Math.min(day, last))\n  return formatIso(date)\n}",
        },
      },
      {
        heading: { vi: "Lãi ngày làm tròn đến đồng", en: "Daily interest rounds to the dong" },
        body: {
          vi: "Một năm = 365 ngày. dailyInterest nhân số dư với lãi suất năm, chia 100, chia 365, rồi Math.round. 0,5 lên. Bảng từng kỳ cộng các dòng đã làm tròn, không làm tròn một lần ở cuối. Đó là quy tắc tiền: đơn vị nhỏ nhất là đồng.",
          en: "One year = 365 days. dailyInterest multiplies balance by the annual rate, divides by 100, divides by 365, then Math.round. 0.5 rounds up. The day ledger sums already-rounded rows, rather than rounding once at the end. That is a money rule: the smallest unit is the dong.",
        },
        code: {
          file: "app/src/lib/interest/money.ts",
          excerpt: "export function dailyInterest(balance: number, annualPercent: number): number {\n  if (balance <= 0 || annualPercent === 0) return 0\n  return roundDong((balance * annualPercent) / 100 / 365)\n}",
        },
      },
      {
        heading: { vi: "Thứ tự trong ngày", en: "Order during the day" },
        body: {
          vi: "Quy tắc đã chốt: gửi, rút, trả lãi trước; rồi lãi ngày trên số dư sau sự kiện. Ngày gửi có lãi. Ngày tất toán hoặc đáo hạn không tính lãi. Khi đọc vòng ngày, hãy hỏi mỗi dòng đang đứng ở bước nào trong thứ tự này.",
          en: "The locked order: deposits, withdrawals, and payouts first; then daily interest on the balance after those events. The deposit day earns. The settlement or maturity day does not. When reading the day loop, ask which step of this order each line is in.",
        },
      },
    ],
    practice: [
      {
        vi: "Tính tay lãi ngày của 10.000.000 đồng ở 6%. Đối chiếu với dailyInterest. Rồi cộng 31 ngày.",
        en: "Hand-compute one day of interest on 10,000,000 dong at 6%. Compare with dailyInterest. Then sum 31 days.",
      },
    ],
  },
  {
    id: "vong-ngay",
    order: 12,
    minutes: 40,
    title: { vi: "Sổ lots và vòng từng ngày", en: "Lots and the day-by-day loop" },
    goal: {
      vi: "Hiểu sổ là danh sách khoản gửi, và vì sao gửi góp không dùng một công thức đóng.",
      en: "See the book as a list of deposit lots, and why installments cannot use one closed formula.",
    },
    sections: [
      {
        heading: { vi: "Lot là một khoản còn trên sổ", en: "A lot is one remaining slice" },
        body: {
          vi: "Mỗi lần gửi tạo một lot: ngày, số tiền, lãi cộng dồn, lãi kỳ hạn đã trả. Rút lấy từ lot cũ trước, tức FIFO. Nhờ vậy phần rút nhận lãi không kỳ hạn theo đúng số ngày khoản đó đã nằm trên sổ.",
          en: "Each deposit creates a lot: date, amount, accrued interest, term interest already paid. A withdrawal takes the oldest lot first: FIFO. That lets the withdrawn slice earn demand interest for the actual days it stayed.",
        },
        code: {
          file: "app/src/lib/interest/simulate.ts",
          excerpt: "type Lot = { date: string; amount: number; accrued: number; paidTerm: number; prepaidCovered: boolean }",
        },
      },
      {
        heading: { vi: "walkDays dừng trước ngày đích", en: "walkDays stops before the end date" },
        body: {
          vi: "Vòng chạy từ from đến trước toExclusive. Ngày xem khi chưa tất toán không có lãi ngày. Ngày đáo hạn cũng không đi vào vòng kỳ hạn. Đây là cửa sổ nửa mở [from, to). Khi đọc một lỗi lệch ngày, hãy hỏi ngày biên có nằm trong vòng không.",
          en: "The loop runs from from until, but not including, toExclusive. An open as-of view has no daily interest on the as-of date. Maturity also stays out of the term loop. This is a half-open window [from, to). When reading a one-day mismatch, ask whether the boundary date entered the loop.",
        },
        code: {
          file: "app/src/lib/interest/simulate.ts",
          excerpt: "for (let date = from; compareIso(date, toExclusive) < 0; date = addDays(date, 1)) {\n    if (date !== from) applyMoves(book, input, date, demandLike)\n    if (periodStart && maturity) maybeSchedulePay(book, payout, periodStart, maturity, date)\n    const balance = total(book)\n    const rate = rateOf(balance)\n    const base = payout === \"prepaid\" ? prepaidDailyBase(book) : balance\n    const interest = dailyInterest(base, rate)",
        },
      },
      {
        heading: { vi: "Vì sao không dùng P(1+r)^n", en: "Why not P(1+r)^n" },
        body: {
          vi: "Gửi góp lệch ngày, rút giữa kỳ, lãi tháng, tái tục: mỗi sự kiện đổi số dư. Công thức đóng chỉ đúng khi một khoản, một lãi suất, một kỳ đúng năm. Vòng ngày chậm hơn với máy, nhưng đọc được từng dòng và khớp quy tắc.",
          en: "Irregular deposits, mid-term withdrawals, monthly interest, rollover: each event changes the balance. A closed formula is only right for one sum, one rate, and a one-year period. A day loop is slower for the machine, but each row can be read and matched to a rule.",
        },
      },
    ],
    practice: [
      {
        vi: "Mở sổ 5.000.000, gửi thêm 5.000.000 sau 5 ngày, rút 6.000.000 sau đó. Vẽ FIFO: lot nào bị lấy trước.",
        en: "Open 5,000,000, add 5,000,000 five days later, then withdraw 6,000,000. Draw FIFO: which lot is taken first.",
      },
    ],
  },
  {
    id: "dang-nhap",
    order: 13,
    minutes: 35,
    title: { vi: "Đăng nhập, cookie, và điều phối API", en: "Sign-in, cookies, and API dispatch" },
    goal: {
      vi: "Theo một lần đăng nhập từ form đến cookie HttpOnly, rồi hiểu phân quyền.",
      en: "Follow one sign-in from the form to the HttpOnly cookie, then understand authorization.",
    },
    sections: [
      {
        heading: { vi: "Mật khẩu không đi vào giao diện sau khi gửi", en: "The password leaves the UI after submit" },
        body: {
          vi: "LoginPage gửi email và mật khẩu bằng api(), luôn kèm credentials: include. Tài khoản thường: máy chủ kiểm mật khẩu bằng scrypt trên bản băm đã lưu. Admin: máy chủ so ADMIN_PASSWORD, không dùng bản băm user. Đúng thì đặt cookie savin_session. Cookie HttpOnly: JavaScript trên trang không đọc được. SameSite=Lax giảm gửi cookie từ trang khác.",
          en: "LoginPage sends email and password through api(), always with credentials: include. For a normal account, the server checks the password with scrypt against the stored hash. For admin, the server compares ADMIN_PASSWORD and does not use a user hash. If it matches, the server sets the savin_session cookie. HttpOnly means page JavaScript cannot read it. SameSite=Lax reduces cookie sending from other sites.",
        },
        code: {
          file: "app/src/lib/api.ts",
          excerpt: 'const response = await fetch(path, {\n    ...init,\n    credentials: "include",\n    cache: "no-store",\n    headers: {\n      "content-type": "application/json",\n      ...(init?.headers ?? {}),\n    },\n  })',
        },
      },
      {
        heading: { vi: "Phiên là chữ ký, không phải chỗ chứa mật khẩu", en: "A session is a signature, not a password store" },
        body: {
          vi: "session.ts ký payload gồm id người dùng và hạn dùng bằng HMAC-SHA256 với SESSION_SECRET. API cần biết người dùng thì đọc cookie, kiểm chữ ký, rồi tìm user. GET /api/auth/me khi chưa đăng nhập trả { user: null }, không trả lỗi. Giao diện dựa vào đó để vẽ menu.",
          en: "session.ts signs a payload of user id and expiry with HMAC-SHA256 and SESSION_SECRET. An API that needs a user reads the cookie, checks the signature, then finds the user. GET /api/auth/me returns { user: null } when signed out, not an error. The UI uses that to draw the menu.",
        },
      },
      {
        heading: { vi: "Xác thực khác phân quyền", en: "Authentication is not authorization" },
        body: {
          vi: "Đăng nhập trả lời: bạn là ai. Phân quyền trả lời: bạn được làm gì. requireAdmin kiểm role. Lớp học kiểm admin hoặc learnAccess. Ẩn nút trên React không đủ. dispatch.ts phải từ chối nếu cookie không đủ quyền.",
          en: "Sign-in answers: who are you. Authorization answers: what may you do. requireAdmin checks role. The course checks admin or learnAccess. Hiding a React button is not enough. dispatch.ts must refuse a cookie without the right.",
        },
        code: {
          file: "app/server/dispatch.ts",
          excerpt: "async function requireAdmin(cookie: string | undefined): Promise<StoredUser | Result> {\n  const user = await actor(cookie)\n  if (!user || user.role !== \"admin\") return { status: 401, body: { error: \"forbidden\" } }\n  return user\n}",
        },
      },
    ],
    practice: [
      {
        vi: "Đăng xuất, gọi lại /api/auth/me. Ghi status và body. Rồi đăng nhập và gọi lại.",
        en: "Sign out, call /api/auth/me again. Record status and body. Then sign in and call again.",
      },
    ],
  },
  {
    id: "luu-va-trien-khai",
    order: 14,
    minutes: 30,
    title: { vi: "Lưu kịch bản, Neon, và hai môi trường", en: "Saving scenarios, Neon, and two environments" },
    goal: {
      vi: "Hiểu cùng một hàm store chạy được với file local hoặc Neon, và vì sao secret không lên GitHub.",
      en: "See the same store functions work with a local file or Neon, and why secrets stay off GitHub.",
    },
    sections: [
      {
        heading: { vi: "Một cửa, hai kho", en: "One door, two stores" },
        body: {
          vi: "hasDatabase() xem DATABASE_URL. Có thì SQL Neon. Không thì đọc ghi app/data/store.json. Hàm listScenarios, insertUser che chỗ khác nhau. dispatch.ts không cần biết đang dùng kho nào. Đó là abstraction: phần trên gọi việc, phần dưới chọn chỗ cất. Bài sau mở schema: bốn bảng nối với users bằng khóa.",
          en: "hasDatabase() checks DATABASE_URL. If present, Neon SQL. If not, read and write app/data/store.json. Functions such as listScenarios and insertUser hide the difference. dispatch.ts does not need to know which store is live. That is abstraction: the top asks for a job; the bottom picks the cabinet. The next lesson opens the schema: four tables joined to users by keys.",
        },
      },
      {
        heading: { vi: "Lưu kịch bản cần phiên", en: "Saving a scenario needs a session" },
        body: {
          vi: "Chưa đăng nhập vẫn giả lập được. POST /api/scenarios đòi cookie. Máy chủ gắn userId từ phiên, không tin userId do trình duyệt tự khai. Payload là bản nháp form. Mở lại kịch bản thì readDraft dựng lại draft.",
          en: "A signed-out user can still simulate. POST /api/scenarios requires the cookie. The server attaches userId from the session, and does not trust a userId claimed by the browser. The payload is the form draft. Reopening a scenario rebuilds the draft with readDraft.",
        },
      },
      {
        heading: { vi: "Local và Vercel", en: "Local and Vercel" },
        body: {
          vi: "npm run dev mở cổng 5174, Vite gắn middleware API. Vercel phục vụ file tĩnh và hàm api. Import máy chủ trên Vercel dùng đuôi .js dù nguồn là TypeScript. .env và biến môi trường giữ DATABASE_URL, SESSION_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD. File .env không commit.",
          en: "npm run dev opens port 5174, and Vite attaches the API middleware. Vercel serves static files and api functions. Server imports on Vercel use a .js suffix even when the source is TypeScript. .env and environment variables hold DATABASE_URL, SESSION_SECRET, ADMIN_EMAIL, and ADMIN_PASSWORD. .env is not committed.",
        },
      },
    ],
    practice: [
      {
        vi: "Lưu một kịch bản khi đã đăng nhập. Mở tab Mạng, xem POST /api/scenarios gửi gì và không gửi gì.",
        en: "Save a scenario while signed in. Open the Network tab and see what POST /api/scenarios sends and what it does not send.",
      },
    ],
  },
  {
    id: "co-so-du-lieu",
    order: 15,
    minutes: 40,
    title: { vi: "Cấu trúc cơ sở dữ liệu Savin", en: "Savin database structure" },
    goal: {
      vi: "Đọc bốn bảng thật của Savin, chỉ ra khóa chính, khóa ngoại, và mối liên kết giữa các hàng.",
      en: "Read Savin’s four real tables, and name primary keys, foreign keys, and the links between rows.",
    },
    sections: [
      {
        heading: { vi: "Bảng, hàng, cột", en: "Tables, rows, columns" },
        body: {
          vi: "Cơ sở dữ liệu quan hệ cất sự việc thành bảng. Một bảng là một loại sự việc. Một hàng là một sự việc. Một cột là một thuộc tính. Savin có bốn bảng trong app/server/db.ts: users, scenarios, learn_invites, learn_access. Schema chạy khi có DATABASE_URL. Khi không có, cùng các hàng nằm trong store.json. Phiên đăng nhập không có bảng: cookie savin_session mang sub là users.id. Bài học không nằm trong DB: nội dung ở learn-content.ts, API chỉ trả khi role là admin hoặc learn_access còn hiệu lực.",
          en: "A relational database stores events as tables. A table is one kind of event. A row is one event. A column is one attribute. Savin has four tables in app/server/db.ts: users, scenarios, learn_invites, learn_access. The schema runs when DATABASE_URL is set. When it is not, the same rows live in store.json. Sign-in has no table: the savin_session cookie carries sub as users.id. Lessons are not in the DB: the text is in learn-content.ts, and the API returns it only when role is admin or learn_access is still active.",
        },
        diagram: {
          caption: { vi: "Bốn bảng nối với users", en: "Four tables joined to users" },
          steps: [
            { vi: "users là gốc: mỗi tài khoản một hàng", en: "users is the root: one row per account" },
            { vi: "scenarios.user_id trỏ users.id: một người, nhiều kịch bản", en: "scenarios.user_id points to users.id: one person, many scenarios" },
            { vi: "learn_invites.created_by trỏ người tạo lời mời", en: "learn_invites.created_by points to the invite creator" },
            { vi: "learn_invites.redeemed_by trỏ người nhận, hoặc để trống", en: "learn_invites.redeemed_by points to the recipient, or stays empty" },
            { vi: "learn_access.user_id vừa là khóa chính vừa là khóa ngoại: một người, tối đa một dòng quyền", en: "learn_access.user_id is both primary key and foreign key: one person, at most one access row" },
            { vi: "learn_access.invite_id trỏ lời mời đã mở quyền, hoặc để trống", en: "learn_access.invite_id points to the invite that opened access, or stays empty" },
          ],
        },
      },
      {
        heading: { vi: "Ba loại khóa", en: "Three kinds of keys" },
        body: {
          vi: "Khóa chính trả lời hàng này là ai. Savin dùng uuid, không dùng email làm khóa chính, vì email có thể đổi mà kịch bản vẫn phải thuộc đúng người. UNIQUE trả lời giá trị này không được trùng: email đăng nhập, và token_hash của lời mời. Khóa ngoại trả lời hàng này thuộc về ai: scenarios.user_id phải có trong users.id. JOIN đi theo khóa ngoại. Index scenarios_by_user giúp tìm nhanh, không phải khóa.",
          en: "A primary key answers which row this is. Savin uses uuid, not email, as the primary key, because email can change while scenarios must still belong to the same person. UNIQUE answers that a value must not repeat: the login email, and an invite token_hash. A foreign key answers who this row belongs to: scenarios.user_id must exist in users.id. JOIN follows the foreign key. The scenarios_by_user index speeds lookup; it is not a key.",
        },
        facts: [
          {
            name: { vi: "users.id", en: "users.id" },
            use: { vi: "Khóa chính uuid", en: "uuid primary key" },
            why: { vi: "Cookie và mọi khóa ngoại trỏ vào đây", en: "The cookie and every foreign key point here" },
          },
          {
            name: { vi: "users.email", en: "users.email" },
            use: { vi: "UNIQUE, khóa đăng nhập", en: "UNIQUE login key" },
            why: { vi: "Hai tài khoản không cùng một email", en: "Two accounts cannot share one email" },
          },
          {
            name: { vi: "scenarios.id", en: "scenarios.id" },
            use: { vi: "Khóa chính kịch bản", en: "Scenario primary key" },
            why: { vi: "Xóa một kịch bản theo id, không theo tên", en: "Delete one scenario by id, not by name" },
          },
          {
            name: { vi: "scenarios.user_id", en: "scenarios.user_id" },
            use: { vi: "Khóa ngoại tới users.id", en: "Foreign key to users.id" },
            why: { vi: "Kịch bản phải thuộc một tài khoản còn tồn tại", en: "A scenario must belong to an existing account" },
          },
          {
            name: { vi: "learn_invites.token_hash", en: "learn_invites.token_hash" },
            use: { vi: "UNIQUE, khóa tra link", en: "UNIQUE lookup key for the link" },
            why: { vi: "Kho không giữ mã gốc; máy chủ băm rồi tìm", en: "The store keeps no raw token; the server hashes, then looks up" },
          },
          {
            name: { vi: "learn_access.user_id", en: "learn_access.user_id" },
            use: { vi: "Khóa chính và khóa ngoại", en: "Primary key and foreign key" },
            why: { vi: "Một tài khoản chỉ một dòng quyền học", en: "One account has only one course-access row" },
          },
        ],
      },
      {
        heading: { vi: "Bảng users", en: "The users table" },
        body: {
          vi: "Mỗi người một hàng. id là uuid. email unique. password_hash giữ bản băm scrypt của tài khoản thường. Đăng nhập admin so ADMIN_PASSWORD; hàng admin vẫn có hash vì cột này NOT NULL. role mặc định user. Schema không có CHECK trên role, nên chỉ code giữ admin hoặc user. created_at ghi lúc tạo. Đăng ký trùng email thì Neon trả lỗi unique, insertUser trả false.",
          en: "One person, one row. id is a uuid. email is unique. password_hash holds the scrypt hash of a normal account. Admin sign-in compares ADMIN_PASSWORD; the admin row still has a hash because this column is NOT NULL. role defaults to user. The schema has no CHECK on role, so only code keeps admin or user. created_at records creation. A duplicate email makes Neon raise a unique error, and insertUser returns false.",
        },
        code: {
          file: "app/server/db.ts",
          excerpt: "  await db`create table if not exists users (\n    id uuid primary key,\n    email text not null unique,\n    password_hash text not null,\n    role text not null default 'user',\n    created_at timestamptz not null default now()\n  )`",
        },
      },
      {
        heading: { vi: "scenarios: quan hệ một-nhiều", en: "scenarios: a one-to-many relation" },
        body: {
          vi: "Một user có nhiều kịch bản. Mỗi kịch bản một hàng. user_id NOT NULL REFERENCES users(id) ON DELETE CASCADE: xóa tài khoản thì Postgres xóa luôn kịch bản của người đó. POST /api/scenarios gắn user_id từ cookie, không tin userId trình duyệt tự khai. payload là jsonb: bản nháp form nằm trong một cột tài liệu, còn quan hệ sở hữu vẫn là user_id. Index (user_id, created_at desc) phục vụ listScenarios: lấy kịch bản của một người, mới nhất trước.",
          en: "One user has many scenarios. Each scenario is one row. user_id NOT NULL REFERENCES users(id) ON DELETE CASCADE: deleting an account makes Postgres also delete that person’s scenarios. POST /api/scenarios attaches user_id from the cookie, and does not trust a userId claimed by the browser. payload is jsonb: the form draft sits in one document column, while ownership is still user_id. The index (user_id, created_at desc) serves listScenarios: fetch one person’s scenarios, newest first.",
        },
        code: {
          file: "app/server/db.ts",
          excerpt: "  await db`create table if not exists scenarios (\n    id uuid primary key,\n    user_id uuid not null references users(id) on delete cascade,\n    name text not null,\n    payload jsonb not null,\n    created_at timestamptz not null default now()\n  )`\n  await db`create index if not exists scenarios_by_user on scenarios (user_id, created_at desc)`",
        },
      },
      {
        heading: { vi: "learn_invites: hai vai trên cùng bảng users", en: "learn_invites: two roles on the same users table" },
        body: {
          vi: "Một lời mời một hàng. created_by bắt buộc, trỏ admin tạo link, ON DELETE CASCADE. redeemed_by tùy chọn, lúc tạo là NULL, nhận xong mới điền, ON DELETE SET NULL: xóa người nhận thì lời mời còn, chỉ mất tên người đã dùng. Hai khóa ngoại cùng trỏ users vì người tạo và người nhận là hai vai. status không phải cột: learnInviteStatus đọc revoked_at, redeemed_by, redeemed_at, expires_at rồi mới kết luận open, used, expired, revoked. Tìm link không dùng id trên URL. Máy chủ băm mã, rồi WHERE token_hash.",
          en: "One invite, one row. created_by is required, points to the admin who created the link, ON DELETE CASCADE. redeemed_by is optional, NULL at creation, filled after redeem, ON DELETE SET NULL: deleting the recipient leaves the invite, and only drops the name of who used it. Two foreign keys both point to users because creator and recipient are two roles. status is not a column: learnInviteStatus reads revoked_at, redeemed_by, redeemed_at, expires_at, then concludes open, used, expired, revoked. Link lookup does not use id on the URL. The server hashes the token, then WHERE token_hash.",
        },
        code: {
          file: "app/server/db.ts",
          excerpt: "  await db`create table if not exists learn_invites (\n    id uuid primary key,\n    token_hash text not null unique,\n    label text not null,\n    created_by uuid not null references users(id) on delete cascade,\n    created_at timestamptz not null default now(),\n    expires_at timestamptz not null,\n    revoked_at timestamptz,\n    redeemed_by uuid references users(id) on delete set null,\n    redeemed_at timestamptz\n  )`",
        },
      },
      {
        heading: { vi: "learn_access: quan hệ một-một", en: "learn_access: a one-to-one relation" },
        body: {
          vi: "user_id vừa PRIMARY KEY vừa REFERENCES users(id) ON DELETE CASCADE. Một tài khoản tối đa một dòng. invite_id REFERENCES learn_invites(id) ON DELETE SET NULL: xóa lời mời thì dòng quyền có thể còn, chỉ mất nguồn. revoked_at là xóa mềm: cắt quyền không xóa hàng, hasLearnAccess đòi revoked_at IS NULL. Cấp lại dùng ON CONFLICT (user_id) DO UPDATE, cùng một hàng, không nhân bản. Admin vào lớp vì role, không cần dòng learn_access. canLearn đúng khi role là admin hoặc hasLearnAccess.",
          en: "user_id is both PRIMARY KEY and REFERENCES users(id) ON DELETE CASCADE. One account has at most one row. invite_id REFERENCES learn_invites(id) ON DELETE SET NULL: deleting an invite can leave the access row, and only drops the source. revoked_at is a soft delete: cutting access does not delete the row; hasLearnAccess requires revoked_at IS NULL. Re-granting uses ON CONFLICT (user_id) DO UPDATE, the same row, no duplicate. Admin enters the course because of role, and does not need a learn_access row. canLearn is true when role is admin or hasLearnAccess.",
        },
        code: {
          file: "app/server/db.ts",
          excerpt: "  await db`create table if not exists learn_access (\n    user_id uuid primary key references users(id) on delete cascade,\n    invite_id uuid references learn_invites(id) on delete set null,\n    granted_at timestamptz not null default now(),\n    revoked_at timestamptz\n  )`",
        },
      },
      {
        heading: { vi: "JOIN đi theo khóa ngoại", en: "JOIN follows the foreign key" },
        body: {
          vi: "Trang quản trị không chép email vào từng kịch bản. Nó JOIN. LEFT JOIN giữ hàng bên trái dù bên phải trống: user chưa lưu kịch bản vẫn hiện; lời mời chưa ai nhận vẫn hiện. JOIN thường bỏ hàng không khớp. listAdminUsers đếm kịch bản bằng LEFT JOIN rồi GROUP BY users.id.",
          en: "The admin page does not copy email onto each scenario. It JOINs. LEFT JOIN keeps the left row even when the right side is empty: a user with no saved scenario still appears; an unused invite still appears. An inner JOIN drops unmatched rows. listAdminUsers counts scenarios with LEFT JOIN, then GROUP BY users.id.",
        },
        facts: [
          {
            name: { vi: "users LEFT JOIN scenarios", en: "users LEFT JOIN scenarios" },
            use: { vi: "ON s.user_id = u.id", en: "ON s.user_id = u.id" },
            why: { vi: "Đếm kịch bản từng người, kể cả số 0", en: "Count each person’s scenarios, including zero" },
          },
          {
            name: { vi: "scenarios JOIN users", en: "scenarios JOIN users" },
            use: { vi: "ON u.id = s.user_id", en: "ON u.id = s.user_id" },
            why: { vi: "Danh sách kịch bản kèm email chủ", en: "Scenario list with the owner email" },
          },
          {
            name: { vi: "learn_invites LEFT JOIN users", en: "learn_invites LEFT JOIN users" },
            use: { vi: "ON u.id = i.redeemed_by", en: "ON u.id = i.redeemed_by" },
            why: { vi: "Hiện email người đã nhận, nếu có", en: "Show the redeemer email, if any" },
          },
          {
            name: { vi: "learn_access JOIN users", en: "learn_access JOIN users" },
            use: { vi: "ON u.id = a.user_id", en: "ON u.id = a.user_id" },
            why: { vi: "Người đã vào lớp, kèm email", en: "Learners with access, with email" },
          },
          {
            name: { vi: "learn_access LEFT JOIN learn_invites", en: "learn_access LEFT JOIN learn_invites" },
            use: { vi: "ON i.id = a.invite_id", en: "ON i.id = a.invite_id" },
            why: { vi: "Hiện ghi chú lời mời, nếu còn", en: "Show the invite note, if it remains" },
          },
        ],
        code: {
          file: "app/server/store.ts",
          excerpt: "    const rows = await sql()`select u.id, u.email, u.role, u.created_at, count(s.id)::int as scenario_count from users u left join scenarios s on s.user_id = u.id group by u.id order by u.created_at desc`",
        },
      },
      {
        heading: { vi: "Khi xóa hàng gốc", en: "When a parent row is deleted" },
        body: {
          vi: "ON DELETE nói việc gì xảy ra với hàng con. CASCADE xóa theo: mất user thì mất scenarios, learn_access, và lời mời do user đó tạo. SET NULL giữ hàng con, chỉ cắt liên kết: mất người nhận thì redeemed_by trống; mất lời mời thì invite_id trống. Cắt quyền học không xóa: ghi revoked_at. Đó là ba cách giữ toàn vẹn, không phải ba tên trang trí.",
          en: "ON DELETE says what happens to child rows. CASCADE deletes along: losing a user also loses scenarios, learn_access, and invites that user created. SET NULL keeps the child row and only cuts the link: losing the recipient empties redeemed_by; losing the invite empties invite_id. Cutting course access does not delete: it writes revoked_at. These are three ways to keep integrity, not three decorative names.",
        },
        diagram: {
          caption: { vi: "Nhận lời mời ghi những hàng nào", en: "Which rows a redeem writes" },
          steps: [
            { vi: "Cookie cho users.id của người đang đăng nhập", en: "The cookie yields users.id of the signed-in person" },
            { vi: "Băm mã trên URL thành token_hash", en: "Hash the URL token into token_hash" },
            { vi: "UPDATE learn_invites khi còn mở: điền redeemed_by và redeemed_at", en: "UPDATE learn_invites while still open: fill redeemed_by and redeemed_at" },
            { vi: "Ghi learn_access: user_id và invite_id, xóa revoked_at nếu cấp lại", en: "Write learn_access: user_id and invite_id, clearing revoked_at on re-grant" },
            { vi: "Lần sau hasLearnAccess đọc learn_access theo user_id", en: "Later hasLearnAccess reads learn_access by user_id" },
          ],
        },
        code: {
          file: "app/server/store.ts",
          excerpt: "    const claimed = await sql()`update learn_invites\n      set redeemed_by = ${userId}, redeemed_at = ${now}\n      where token_hash = ${tokenHash}\n        and redeemed_by is null\n        and revoked_at is null\n        and expires_at > ${now}\n      returning id`",
        },
      },
      {
        heading: { vi: "store.json cùng khóa, không có ràng buộc SQL", en: "store.json shares the keys, without SQL constraints" },
        body: {
          vi: "File JSON dùng cùng khóa logic: userId, createdBy, redeemedBy, inviteId, tokenHash. Không có FOREIGN KEY. insertScenario trên file không kiểm user còn tồn tại. deleteUser trên file phải tự xóa scenarios và learnAccess, rồi đặt redeemedBy về null. Neon làm việc đó bằng ON DELETE. File không xóa lời mời do user đó createdBy; Neon thì created_by ON DELETE CASCADE sẽ xóa. Trùng email trên file là tìm trong mảng; trên Neon là unique. Nhận lời mời trên Neon là UPDATE có điều kiện redeemed_by IS NULL: hai người bấm cùng lúc thì chỉ một hàng đổi. File đọc-sửa-ghi store.json, không khóa hàng.",
          en: "The JSON file uses the same logical keys: userId, createdBy, redeemedBy, inviteId, tokenHash. There is no FOREIGN KEY. insertScenario on the file does not check that the user still exists. deleteUser on the file must itself delete scenarios and learnAccess, then set redeemedBy to null. Neon does that work with ON DELETE. The file does not delete invites createdBy that user; Neon created_by ON DELETE CASCADE will delete them. A duplicate email on the file is an array search; on Neon it is unique. Redeeming on Neon is an UPDATE with redeemed_by IS NULL: if two people click at once, only one row changes. The file reads, edits, and writes store.json, with no row lock.",
        },
      },
      {
        heading: { vi: "Cái gì cố ý không vào bảng", en: "What is kept out of tables on purpose" },
        body: {
          vi: "Bản nháp form nằm RAM trình duyệt. savin.viewMode nằm localStorage. Phiên nằm cookie có chữ ký HMAC, payload { sub, exp }: đăng xuất xóa cookie, không có hàng sessions để DELETE. Máy tính lãi không ghi sổ. Bài học nằm file máy chủ. DATABASE_URL, SESSION_SECRET, ADMIN_PASSWORD nằm biến môi trường. Cơ sở dữ liệu Savin giữ quan hệ giữa người, kịch bản, lời mời, và quyền học. Việc khác cất chỗ khác.",
          en: "The form draft lives in browser RAM. savin.viewMode lives in localStorage. The session lives in an HMAC-signed cookie, payload { sub, exp }: sign-out clears the cookie; there is no sessions row to DELETE. The interest engine writes no ledger. Lessons live in a server file. DATABASE_URL, SESSION_SECRET, and ADMIN_PASSWORD live in environment variables. Savin’s database holds relations among people, scenarios, invites, and course access. Other jobs store elsewhere.",
        },
      },
    ],
    practice: [
      {
        vi: "Vẽ bốn bảng. Ghi khóa chính trên mỗi bảng. Kẻ mũi tên khóa ngoại. Đánh 1-n hoặc 1-1 trên từng mũi tên.",
        en: "Draw the four tables. Write the primary key on each table. Draw foreign-key arrows. Mark 1-n or 1-1 on each arrow.",
      },
      {
        vi: "Khi đã đăng nhập, lưu một kịch bản giả lập. Mở scenarios trong đầu: cột nào là khóa chính, cột nào là khóa ngoại, payload giữ gì. Số liệu giả lập, không dùng để gửi tiền thật.",
        en: "While signed in, save one simulated scenario. Open scenarios in your mind: which column is the primary key, which is the foreign key, what payload holds. Figures are simulated, not for a real deposit.",
      },
      {
        vi: "Đọc redeemLearnInvite. Liệt kê hàng nào bị UPDATE, hàng nào bị INSERT hoặc cấp lại, và khóa nào được điền.",
        en: "Read redeemLearnInvite. List which row is UPDATED, which row is INSERTed or re-granted, and which keys are filled.",
      },
    ],
  },
  {
    id: "doc-cho-lech",
    order: 16,
    minutes: 40,
    title: { vi: "Đọc chỗ quy tắc và code chưa khớp", en: "Reading where rules and code still diverge" },
    goal: {
      vi: "Học cách thẩm định: đối chiếu yêu cầu đã chốt với nhánh code, bằng số cụ thể.",
      en: "Learn auditing: compare locked requirements with code branches, using concrete numbers.",
    },
    sections: [
      {
        heading: { vi: "Test xanh chưa đủ", en: "A green test suite is not enough" },
        body: {
          vi: "npm test hiện kiểm vài đường chính: gửi một lần, năm nhuận, rút trước hạn kỳ đầu, tái tục hai kỳ. Bộ test không đặt ngày xem trùng ngày trả lãi tháng, cũng không tất toán sau khi đã tái tục. Người làm phần mềm tài chính phải hỏi: test chưa đi tới nhánh nào.",
          en: "npm test currently checks a few main paths: one deposit, a leap year, first-period early withdrawal, two rollover periods. The suite does not set as-of equal to a monthly payday, and does not settle after a rollover. A financial-software author must ask: which branch has the test not entered.",
        },
      },
      {
        heading: { vi: "Tất toán sau kỳ đầu", en: "Settling after the first period" },
        body: {
          vi: "early chỉ đúng khi asOf đứng trước firstMaturity. Sau khi đã tái tục, ngày xem nằm giữa kỳ mới, runTerm thấy asOf trước đáo hạn hiện tại thì trả sổ mở, dù settle là true. Nút Rút hôm nay cũng đi vào nhánh này. Bài học: điều kiện dùng mốc đầu kỳ có thể sai khi vòng đời dài hơn một kỳ.",
          en: "early is true only when as-of is before firstMaturity. After a rollover, an as-of date inside the new period makes runTerm return an open book even if settle is true. Withdraw today also hits this branch. Lesson: a condition that uses the first milestone can fail once the life of the account is longer than one period.",
        },
        code: {
          file: "app/src/lib/interest/simulate.ts",
          excerpt: "const early = Boolean(input.settle && firstMaturity && compareIso(input.asOfDate, firstMaturity) < 0)\n...\nif (compareIso(input.asOfDate, maturity) < 0) {\n  ...\n  return finish(book, payout, firstMaturity, false)\n}",
        },
      },
      {
        heading: { vi: "Ngày biên của cửa sổ nửa mở", en: "The boundary day of a half-open window" },
        body: {
          vi: "walkDays không chạy ngày asOf. Trả lãi tháng nằm trong walkDays. Nếu ngày xem đúng ngày kỷ niệm tháng, sổ mở, máy chưa trả lãi tháng. Ngày hôm sau mới trả. Khi đọc quy tắc Lãi tháng trả vào ngày kỷ niệm, hãy đối chiếu với vòng lặp, không chỉ với câu chữ trên trang.",
          en: "walkDays does not run the as-of date. Monthly payout lives inside walkDays. If as-of equals the monthly anniversary and the book stays open, the engine has not paid the month yet. The next day pays it. When reading Monthly interest is paid on the calendar anniversary, compare with the loop, not only with the page sentence.",
        },
      },
      {
        heading: { vi: "Cách viết một phát hiện", en: "How to write a finding" },
        body: {
          vi: "Một phát hiện đủ có: đầu vào, số kỳ vọng theo quy tắc, số máy trả, dòng code gây ra, mức độ. Không viết Máy sai chung chung. Ví dụ: mở 10.000.000, 10%, xem 2026-02-01, settle false: kỳ vọng trả tháng 84.940; máy để paid 0 và accrued 84.940.",
          en: "A complete finding has: input, expected number from the rule, engine number, the code line, and severity. Do not write The engine is wrong in general. Example: open 10,000,000 at 10%, as-of 2026-02-01, settle false: expect monthly pay 84,940; the engine leaves paid 0 and accrued 84,940.",
        },
      },
    ],
    practice: [
      {
        vi: "Chọn một phát hiện ở trên. Tự chạy giả lập, chụp số, rồi chỉ đúng hàm và điều kiện if.",
        en: "Pick one finding above. Run the simulator yourself, capture the numbers, then point to the function and the if condition.",
      },
    ],
  },
  {
    id: "loi-moi",
    order: 17,
    minutes: 30,
    title: { vi: "Lời mời lớp học như một bài phân quyền", en: "Course invites as an authorization lesson" },
    goal: {
      vi: "Hiểu vì sao link mời phải gắn với tài khoản, băm mã, và kiểm tra trên máy chủ.",
      en: "See why an invite link must bind to an account, hash the token, and be checked on the server.",
    },
    sections: [
      {
        heading: { vi: "Admin tạo link, không gửi hộ", en: "The admin creates a link and does not send it for you" },
        body: {
          vi: "Trang quản trị tạo lời mời, hiện link /hoc/moi/<mã> một lần, rồi admin copy gửi email hoặc Zalo. App không gửi thư. Mã gốc không lưu. Kho chỉ giữ bản băm. Nếu lộ kho, kẻ lấy dữ liệu không dựng lại được link.",
          en: "Admin creates an invite, shows the /hoc/moi/<token> link once, then the admin copies it to email or Zalo. The app does not send mail. The raw token is not stored. The store keeps only a hash. If the store leaks, the raw link cannot be rebuilt from the hash.",
        },
      },
      {
        heading: { vi: "Nhận lời mời thì gắn quyền vào user", en: "Redeeming binds the right to a user" },
        body: {
          vi: "Người nhận mở link, đăng nhập hoặc đăng ký, rồi máy chủ đánh dấu lời mời đã dùng và ghi learnAccess cho user đó. Lần sau chỉ cần đăng nhập. Link Zalo dễ bị chuyển tiếp, nên một mã chỉ nhận một lần. Admin thu hồi được lời mời hoặc cắt quyền học.",
          en: "The recipient opens the link, signs in or registers, then the server marks the invite used and writes learnAccess for that user. Later visits only need sign-in. A Zalo link is easy to forward, so one token redeems once. The admin can revoke an invite or cut course access.",
        },
      },
      {
        heading: { vi: "Nội dung bài không nằm trong gói JavaScript công khai", en: "Lesson text is not in the public JavaScript bundle" },
        body: {
          vi: "Nếu giáo trình nằm trong file React, ai tải trang cũng đọc được trong mã nguồn trình duyệt, dù menu bị ẩn. Savin để nội dung bài trên máy chủ. GET /api/learn/lessons chỉ trả bài khi phiên là admin hoặc đã được mời. Đây là khác biệt giữa giấu nút và khóa tài liệu.",
          en: "If the course lived in a React file, anyone who loads the site could read it in browser sources, even with the menu hidden. Savin keeps lesson text on the server. GET /api/learn/lessons returns lessons only when the session is admin or invited. That is the difference between hiding a button and locking a document.",
        },
      },
    ],
    practice: [
      {
        vi: "Tạo một lời mời, copy link, mở bằng tài khoản thường, rồi thử mở lại link bằng tài khoản khác. Ghi kết quả.",
        en: "Create an invite, copy the link, open it with a normal account, then try the same link with another account. Record the result.",
      },
    ],
  },
]

export function listLearnCards(): LearnLessonCard[] {
  return LEARN_LESSONS.map(({ id, order, minutes, title, goal }) => ({ id, order, minutes, title, goal }))
}

export function findLearnLesson(id: string) {
  return LEARN_LESSONS.find((lesson) => lesson.id === id) ?? null
}
