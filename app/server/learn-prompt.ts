import type { Pair } from "./learn-content.js"

export type LearnGuidePromptStep = {
  id: string
  order: number
  title: Pair
  weak: Pair
  why: Pair
  prompt: Pair
  check: Pair
  lessonIds: string[]
}

export type LearnGuidePrompt = {
  intent: Pair
  rules: Pair[]
  rhythm: Pair[]
  frame: Pair[]
  qualityNotes: Pair[]
  teamGuide: Pair[]
  constitution: Pair
  weakExample: Pair
  strongExample: Pair
  steps: LearnGuidePromptStep[]
  master: Pair
  orchestrator: Pair
  repair: Pair
  audit: Pair
  finish: Pair[]
}

export const LEARN_PROMPT: LearnGuidePrompt = {
  intent: {
    vi: "Bạn là nhà chỉ huy. Cursor là tác nhân thực thi. Mỗi lệnh có luật, phạm vi, việc làm, và cổng kiểm. Số liệu giả lập, không dùng để gửi tiền thật.",
    en: "You are the commander. Cursor is the executing agent. Each command has rules, scope, work, and a check gate. Figures are simulated, not for a real deposit.",
  },
  rules: [
    { vi: "Mở workspace Savin, Agent mode, rồi mới dán lệnh.", en: "Open the Savin workspace in Agent mode, then paste the command." },
    { vi: "Dán Lệnh 0 một lần đầu phiên.", en: "Paste Command 0 once at the start of the session." },
    { vi: "Mỗi lần chỉ giao một cổng.", en: "Hand over one gate at a time." },
    { vi: "AI báo xong chưa phải cổng đã qua. Bạn tự mở app và chạy test.", en: "The AI saying done is not a passed gate. You open the app and run the tests." },
    { vi: "Không dán mật khẩu, DATABASE_URL, hay nội dung .env vào chat.", en: "Do not paste passwords, DATABASE_URL, or .env contents into chat." },
    { vi: "Không bảo Cursor commit khi bạn chưa muốn commit.", en: "Do not ask Cursor to commit until you want a commit." },
  ],
  rhythm: [
    { vi: "Dán Lệnh 0", en: "Paste Command 0" },
    { vi: "Dán một lệnh cổng", en: "Paste one gate command" },
    { vi: "Đợi Cursor làm", en: "Wait for Cursor to work" },
    { vi: "Tự kiểm theo cổng", en: "Check the gate yourself" },
    { vi: "Đạt rồi mới sang cổng kế", en: "Move on only after the gate passes" },
  ],
  frame: [
    { vi: "Luật phiên: đọc file nào, không làm gì.", en: "Session rules: which files to read, what not to do." },
    { vi: "Phạm vi: phần nào được sửa, phần nào đứng yên.", en: "Scope: what may change, what stays still." },
    { vi: "Việc làm: trang, hàm, hành vi.", en: "Work: page, function, behavior." },
    { vi: "Cổng kiểm: test, trang, số cần đối.", en: "Check gate: test, page, number to match." },
    { vi: "Cách báo xong: file đã sửa và cách bạn tự kiểm.", en: "Done report: files changed and how you will check." },
  ],
  qualityNotes: [
    {
      vi: "Hỏi trước, chốt kế hoạch, rồi mới sửa: việc lớn hoặc còn mơ hồ hãy dùng Ask/Plan mode nêu danh sách file sẽ đụng và chỗ chưa rõ trước khi cho Agent sửa code.",
      en: "Plan before editing: for larger or unclear work, ask in Ask/Plan mode for the file list and open questions before letting Agent edit code.",
    },
    {
      vi: "Đưa bằng chứng thật thay vì mô tả cảm tính: chỉ thẳng file, hàm, đầu vào → số máy → số theo quy tắc, log lỗi, hoặc ảnh chụp màn hình.",
      en: "Give real evidence instead of vague words: name the file, function, input → engine number → rule number, exact error log, or screenshot.",
    },
    {
      vi: "Khóa rõ phần KHÔNG làm và phần ĐỨNG YÊN: nói rõ file nào không được đụng và không cài thêm thư viện ngoài ý muốn.",
      en: "State what NOT to do and what stays still: name untouched files and forbid unrequested libraries.",
    },
    {
      vi: "Mở phiên chat mới sau 1–2 cổng: chat quá dài làm AI quên luật đầu phiên. Đặt luật nền trong .cursor/rules/*.mdc và dán lại Lệnh 0 khi sang cổng mới.",
      en: "Start a fresh chat every 1–2 gates: long chats blur early rules. Keep standing rules in .cursor/rules/*.mdc and paste Command 0 again on a fresh session.",
    },
    {
      vi: "Tách người làm và người kiểm: đừng hỏi \"xong chưa?\" trên cùng một lượt vừa code. Kiểm bằng npm test, lint, build, trình duyệt, hoặc một agent đọc độc lập.",
      en: "Separate builder and checker: do not ask \"is it done?\" in the same breath as coding. Verify with npm test, lint, build, the browser, or an independent read-only agent.",
    },
  ],
  teamGuide: [
    {
      vi: "Tránh đóng vai nhóm AI trong một lượt chat: viết \"đóng vai PM, Dev, QA bàn với nhau\" vẫn chỉ là một AI tự nói rồi tự gật đầu, dài dòng và dễ bỏ sót lỗi.",
      en: "Avoid fake role-play teams in one chat: asking one AI to act as PM, Dev, and QA still uses one mind agreeing with itself, adding length while missing bugs.",
    },
    {
      vi: "Dùng điều phối + agent phụ khi việc có nhiều mảnh độc lập: 1 AI chính giữ quyền sửa file; các agent phụ chạy ngữ cảnh riêng để khảo sát, thẩm định quy tắc (chỉ đọc), hoặc kiểm trình duyệt.",
      en: "Use an orchestrator plus subagents when work splits cleanly: one main AI edits files; subagents work in clean contexts to explore, audit rules (read-only), or test in the browser.",
    },
    {
      vi: "Không cho hai agent cùng sửa chung một file để tránh ghi đè, xung đột.",
      en: "Never let two agents edit the same file at once, or they will overwrite each other.",
    },
    {
      vi: "Không auto một mạch từ cổng 1 đến cổng 9: luôn giữ điểm dừng duyệt của nhà chỉ huy khi đụng quy tắc tính lãi, cơ sở dữ liệu, đăng nhập/phân quyền, hoặc trước khi commit.",
      en: "Do not auto-run gates 1 through 9 unreviewed: keep a commander checkpoint whenever work touches interest rules, the database, auth/permissions, or commits.",
    },
  ],
  constitution: {
    vi: `Bạn là tác nhân thực thi của dự án Savin trong workspace hiện tại.
Người dùng là nhà chỉ huy. Bạn làm đúng lệnh, trong phạm vi được giao.

Đọc trước khi sửa:
- AGENTS.md
- .cursor/rules/savin-core.mdc
- .cursor/rules/savin-products.mdc
- .cursor/rules/savin-interest.mdc
- .cursor/rules/savin-ui-auth.mdc
- .cursor/rules/savin-locked.mdc

Ranh giới:
- Chỉ làm việc trong dự án Savin này.
- Không sửa d:\\maths. Không import code Maths. Không gọi API Maths. Không dùng maths_session.
- Số liệu là giả lập. Không lấy lãi suất thật. Không gắn số giả vào tên ngân hàng thật.
- Không commit, không push, trừ khi nhà chỉ huy bảo commit+push.
- Không ghi secret vào file được commit. Không in nội dung .env ra chat.

Cách làm:
- Làm đúng phạm vi lệnh này.
- Giữ stack hiện có: Vite, React, TypeScript, react-router-dom.
- Import máy chủ và app/api dùng đuôi .js.
- Chuỗi giao diện là { vi, en }. Mặc định tiếng Việt. Khóa savin.viewMode.
- Cookie phiên savin_session, HttpOnly, Path=/, SameSite=Lax.
- Gọi API với credentials: "include".
- GET /api/auth/me khi chưa đăng nhập trả { user: null }.

Khi xong, báo:
1. File đã sửa
2. Cách nhà chỉ huy tự kiểm
3. Việc còn ngoài phạm vi
Không tự mở rộng sang lãi suất thật hay so sánh ngân hàng thật.`,
    en: `You are the executing agent for the Savin project in the current workspace.
The user is the commander. Do exactly this command, inside the given scope.

Read before editing:
- AGENTS.md
- .cursor/rules/savin-core.mdc
- .cursor/rules/savin-products.mdc
- .cursor/rules/savin-interest.mdc
- .cursor/rules/savin-ui-auth.mdc
- .cursor/rules/savin-locked.mdc

Boundaries:
- Work only in this Savin project.
- Do not edit d:\\maths. Do not import Maths code. Do not call Maths APIs. Do not use maths_session.
- Figures are simulated. Do not fetch real rates. Do not attach fake rates to real bank names.
- Do not commit or push unless the commander says commit+push.
- Do not write secrets into committed files. Do not print .env contents in chat.

How to work:
- Stay inside this command's scope.
- Keep the current stack: Vite, React, TypeScript, react-router-dom.
- Server and app/api imports use the .js suffix.
- UI strings are { vi, en }. Default Vietnamese. Key savin.viewMode.
- Session cookie savin_session, HttpOnly, Path=/, SameSite=Lax.
- Call APIs with credentials: "include".
- GET /api/auth/me when signed out returns { user: null }.

When done, report:
1. Files changed
2. How the commander can check
3. Work left outside scope
Do not expand into real rates or real-bank comparison.`,
  },
  weakExample: {
    vi: "Làm giúp trang giả lập cho đẹp và tính lãi giúp tôi.",
    en: "Make the simulate page nicer and calculate the interest for me.",
  },
  strongExample: {
    vi: "Áp dụng Lệnh 0. Phạm vi: chỉ /gia-lap. Hiện quy tắc đang chạy, bảng từng kỳ, nút rút hôm nay, dòng số liệu giả lập. Xong khi chưa đăng nhập vẫn chạy được một kịch bản và đổi lãi suất thì bảng đổi.",
    en: "Apply Command 0. Scope: only /gia-lap. Show the running rules, ledger table, Withdraw today, and the simulated-figures line. Done when a signed-out user can run one scenario and changing the rate changes the table.",
  },
  steps: [
    {
      id: "c1",
      order: 1,
      title: { vi: "Cổng 1 · Khung app và luật", en: "Gate 1 · App shell and rules" },
      weak: { vi: "Tạo giúp tôi một web app tiết kiệm.", en: "Create a savings web app for me." },
      why: {
        vi: "Lệnh yếu không nói workspace, stack, hay luật. Cursor dễ dựng một app khác, hoặc kéo theo dự án ngoài Savin.",
        en: "The weak command names no workspace, stack, or rules. Cursor may build a different app, or pull in work outside Savin.",
      },
      prompt: {
        vi: `Áp dụng Lệnh 0.

Phạm vi: khung dự án Savin. Chưa làm máy tính lãi.

Làm:
- Giữ app/ là Root Directory. Vite React TypeScript.
- Có AGENTS.md và năm file trong .cursor/rules đúng luật Savin hiện hành.
- .gitignore bỏ .env, node_modules, dist.
- npm run dev chạy cổng 5174.

Nếu khung đã có: đối chiếu, chỉ sửa chỗ lệch. Không viết lại cả repo.

Xong khi:
- npm run dev mở được trang.
- Các file luật đã có mặt.
- Chưa có lãi suất thật.`,
        en: `Apply Command 0.

Scope: the Savin project shell. Do not build the interest engine yet.

Do:
- Keep app/ as Root Directory. Vite React TypeScript.
- Keep AGENTS.md and the five files in .cursor/rules matching current Savin rules.
- .gitignore excludes .env, node_modules, dist.
- npm run dev runs on port 5174.

If the shell already exists: compare it, fix only gaps. Do not rewrite the repo.

Done when:
- npm run dev opens a page.
- The rule files are present.
- No real interest rates are present.`,
      },
      check: {
        vi: "Chạy npm run dev, mở trang, xác nhận không có file luật bị thiếu.",
        en: "Run npm run dev, open the page, confirm no rule file is missing.",
      },
      lessonIds: ["cay-thu-muc", "cach-viet", "khoi-dong"],
    },
    {
      id: "c2",
      order: 2,
      title: { vi: "Cổng 2 · Ba ngôn ngữ và trang mẫu", en: "Gate 2 · Three languages and the sample page" },
      weak: { vi: "Thêm tiếng Anh vào web.", en: "Add English to the site." },
      why: {
        vi: "Lệnh yếu không nói VI / EN / VI–EN, khóa lưu, hay mặc định tiếng Việt. Dễ thành hai trang rời, hoặc mất chế độ sau khi tải lại.",
        en: "The weak command does not name VI / EN / VI–EN, the storage key, or Vietnamese as default. The result may split into two sites, or lose the mode after reload.",
      },
      prompt: {
        vi: `Áp dụng Lệnh 0.

Phạm vi: giao diện ba ngôn ngữ và trang /.

Làm:
- ViewMode vi | en | bi. Nút VI / EN / VI–EN.
- Chuỗi là { vi, en }. Mặc định vi. Lưu savin.viewMode.
- Trang / hiện Savin mẫu và danh mục loại hình trong savin-products.mdc.
- Mọi chỗ số liệu nhắc: số liệu giả lập, không dùng để gửi tiền thật.
- Chưa đăng nhập vẫn xem được trang này.

Nếu phần này đã có: đối chiếu, chỉ sửa chỗ lệch.

Xong khi:
- Đổi VI / EN / VI–EN thì chữ đổi đúng.
- Tải lại trang vẫn giữ chế độ ngôn ngữ.
- Không hiện tên ngân hàng thật kèm lãi suất giả.`,
        en: `Apply Command 0.

Scope: three-language UI and /.

Do:
- ViewMode vi | en | bi. Buttons VI / EN / VI–EN.
- Strings are { vi, en }. Default vi. Store savin.viewMode.
- / shows Savin sample and the product list in savin-products.mdc.
- Every figures area says the figures are simulated, not for a real deposit.
- Signed-out users can still view this page.

If this already exists: compare it, fix only gaps.

Done when:
- Switching VI / EN / VI–EN changes the text correctly.
- Reloading keeps the language mode.
- No real bank name appears with a fake rate.`,
      },
      check: {
        vi: "Đổi ba nút ngôn ngữ, tải lại trang, xem chữ và dòng giả lập.",
        en: "Switch the three language buttons, reload, check the text and the simulated-figures line.",
      },
      lessonIds: ["ngon-ngu-du-lieu", "dinh-tuyen"],
    },
    {
      id: "c3",
      order: 3,
      title: { vi: "Cổng 3 · Máy tính lãi theo ngày", en: "Gate 3 · Day-by-day interest engine" },
      weak: { vi: "Viết công thức tính lãi kép cho tôi.", en: "Write a compound-interest formula for me." },
      why: {
        vi: "Lệnh yếu kéo Cursor về P(1+r)^n. Savin chạy từng ngày, làm tròn đồng, gửi góp lệch ngày. Công thức đóng làm sai sổ.",
        en: "The weak command pulls Cursor toward P(1+r)^n. Savin walks day by day, rounds to the dong, and accepts uneven deposits. A closed formula breaks the ledger.",
      },
      prompt: {
        vi: `Áp dụng Lệnh 0.

Phạm vi: chỉ app/src/lib/interest và file test. Không sửa giao diện, trừ khi test cần hàm public.

Làm đúng savin-locked.mdc và savin-interest.mdc:
- Một năm 365 ngày. Lãi ngày làm tròn đồng, 0,5 lên.
- Trong ngày: gửi, rút, trả lãi trước; rồi mới tính lãi trên số dư sau sự kiện.
- Ngày gửi có lãi. Ngày tất toán hoặc đáo hạn không tính lãi.
- Cộng kỳ hạn theo tháng lịch. Ngày 31 sang tháng ngắn lấy ngày cuối tháng.
- Không dùng P(1+r)^n, trừ kỳ đúng 1 năm và lãi suất không đổi.
- Đủ loại hình trong savin-products.mdc, kể cả rút một phần FIFO và ngưỡng 1.000.000 đồng.
- simulate() nhận sự kiện theo ngày, chạy từng ngày.

Có test ít nhất: gửi một lần đúng hạn, gửi góp lệch ngày, rút trước hạn, tái tục hai kỳ, ngày 31 sang tháng ngắn, năm nhuận đếm 29/2.

Nếu máy đã có: chạy test, đối luật, chỉ sửa chỗ lệch.

Xong khi:
- npm test xanh.
- Ví dụ 365000 đồng, 10%/năm, lãi ngày = 100.`,
        en: `Apply Command 0.

Scope: only app/src/lib/interest and the test file. Do not edit UI unless a test needs a public function.

Follow savin-locked.mdc and savin-interest.mdc:
- One year is 365 days. Daily interest rounds to the dong, 0.5 up.
- In a day: deposits, withdrawals, and payouts first; then interest on the balance after those events.
- The deposit day earns. The settlement or maturity day does not.
- Add terms by calendar month. Day 31 into a short month takes the last day of that month.
- Do not use P(1+r)^n unless the period is exactly 1 year and the rate is unchanged.
- Cover every product in savin-products.mdc, including FIFO partial withdrawal and the 1,000,000 dong floor.
- simulate() takes dated events and walks day by day.

Keep at least these tests: one deposit held to term, uneven extra deposits, early withdrawal, two rollover periods, day 31 into a short month, leap year counting 29 Feb.

If the engine already exists: run tests, compare with the rules, fix only gaps.

Done when:
- npm test is green.
- Example: 365000 dong at 10%/year, daily interest = 100.`,
      },
      check: {
        vi: "Chạy npm test. Tự tính ví dụ lãi ngày = 100.",
        en: "Run npm test. Check the daily-interest example = 100 yourself.",
      },
      lessonIds: ["thuat-toan", "may-tinh", "lich-va-dong", "vong-ngay"],
    },
    {
      id: "c4",
      order: 4,
      title: { vi: "Cổng 4 · Trang giả lập", en: "Gate 4 · Simulate page" },
      weak: { vi: "Làm giúp trang giả lập cho đẹp và tính lãi giúp tôi.", en: "Make the simulate page nicer and calculate the interest for me." },
      why: {
        vi: "Lệnh yếu không đòi bảng từng kỳ, nút rút hôm nay, hay dòng giả lập. Cursor có thể chỉ hiện một số tổng.",
        en: "The weak command does not ask for the ledger, Withdraw today, or the simulated-figures line. Cursor may show only one total.",
      },
      prompt: {
        vi: `Áp dụng Lệnh 0.

Phạm vi: /gia-lap và form giả lập.

Làm:
- Người dùng chọn loại hình, kỳ hạn, sửa lãi suất mẫu, ngày gửi, ngày xem, số tiền mở sổ.
- Gửi thêm hoặc rút vào ngày người dùng chọn.
- Hiện quy tắc đang chạy, bảng từng kỳ: ngày, sự kiện, số dư, lãi ngày, lãi cộng dồn.
- Có nút rút hôm nay còn bao nhiêu.
- Có dòng nhắc số liệu giả lập.
- Bảng đọc được trên màn hình hẹp.
- Giả lập chạy trên trình duyệt, không gọi API lãi.

Nếu trang đã có: đối chiếu, chỉ sửa chỗ lệch.

Xong khi:
- Chạy một kịch bản, đổi lãi suất, bảng đổi theo.
- Bấm rút hôm nay ra số.
- Chưa đăng nhập vẫn chạy được giả lập.`,
        en: `Apply Command 0.

Scope: /gia-lap and the simulation form.

Do:
- The user picks product, term, editable sample rate, start date, as-of date, opening amount.
- Extra deposits or withdrawals on dates the user chooses.
- Show the running rules and a ledger: date, event, balance, daily interest, accrued interest.
- Include Withdraw today.
- Include the simulated-figures line.
- The table stays readable on a narrow screen.
- Simulation runs in the browser and does not call an interest API.

If the page already exists: compare it, fix only gaps.

Done when:
- Run one scenario, change the rate, the table changes.
- Withdraw today returns a number.
- A signed-out user can still simulate.`,
      },
      check: {
        vi: "Mở /gia-lap, chạy một kịch bản, đổi lãi, bấm rút hôm nay, thu hẹp cửa sổ xem bảng.",
        en: "Open /gia-lap, run one scenario, change the rate, press Withdraw today, narrow the window and read the table.",
      },
      lessonIds: ["form-gia-lap", "luong-chay"],
    },
    {
      id: "c5",
      order: 5,
      title: { vi: "Cổng 5 · So sánh kịch bản", en: "Gate 5 · Compare scenarios" },
      weak: { vi: "Cho so sánh vài cái.", en: "Let me compare a few things." },
      why: {
        vi: "Lệnh yếu không nói 2–3 kịch bản trên cùng một màn hình. Dễ thành hai trang, hoặc cột này lấy số cột kia.",
        en: "The weak command does not say 2–3 scenarios on one screen. The result may split across pages, or one column may take another column's numbers.",
      },
      prompt: {
        vi: `Áp dụng Lệnh 0.

Phạm vi: /so-sanh.

Làm:
- So 2–3 kịch bản trên cùng một màn hình.
- Mỗi cột có đầu vào chính và kết quả chính.
- Vẫn nhắc số liệu giả lập.

Nếu trang đã có: đối chiếu, chỉ sửa chỗ lệch.

Xong khi:
- Đổi một kịch bản thì cột đó đổi, cột kia giữ nguyên.
- Điện thoại vẫn đọc được các cột, hoặc xếp chồng mà không mất số.`,
        en: `Apply Command 0.

Scope: /so-sanh.

Do:
- Compare 2–3 scenarios on the same screen.
- Each column has the main inputs and main results.
- Keep the simulated-figures line.

If the page already exists: compare it, fix only gaps.

Done when:
- Changing one scenario changes that column and leaves the other still.
- On a phone the columns stay readable, or stack without losing numbers.`,
      },
      check: {
        vi: "Mở /so-sanh, đổi một bên, xác nhận bên kia không đổi.",
        en: "Open /so-sanh, change one side, confirm the other side stays still.",
      },
      lessonIds: ["form-gia-lap"],
    },
    {
      id: "c6",
      order: 6,
      title: { vi: "Cổng 6 · Đăng ký và đăng nhập", en: "Gate 6 · Register and sign in" },
      weak: { vi: "Thêm login.", en: "Add login." },
      why: {
        vi: "Lệnh yếu không nói cookie, /api/auth/me, hay admin lấy mật khẩu từ môi trường. Dễ lưu phiên chỗ khác, hoặc nhét mật khẩu vào code.",
        en: "The weak command names no cookie, /api/auth/me, or admin password from the environment. The session may land in the wrong place, or a password may be written into code.",
      },
      prompt: {
        vi: `Áp dụng Lệnh 0.

Phạm vi: /dang-ky, /dang-nhap, /api/auth/*.

Làm:
- Đăng ký tài khoản thường bằng email và mật khẩu.
- Đăng nhập email và mật khẩu.
- Admin đăng nhập bằng ADMIN_EMAIL và ADMIN_PASSWORD trong .env hoặc biến môi trường. Email quản trị không đăng ký trên form thường.
- Cookie savin_session, HttpOnly, Path=/, SameSite=Lax.
- GET /api/auth/me khi chưa đăng nhập trả { user: null }.
- Gọi API với credentials: "include".
- Có nút hiện mật khẩu.
- Chưa đăng nhập vẫn xem loại hình và chạy giả lập.

Nếu phần này đã có: đối chiếu, chỉ sửa chỗ lệch.
Không đưa mật khẩu admin vào code hay chat.

Xong khi:
- Đăng ký rồi đăng nhập được.
- /api/auth/me trước đăng nhập trả user null, sau đăng nhập trả user.
- Sai mật khẩu thì không vào.`,
        en: `Apply Command 0.

Scope: /dang-ky, /dang-nhap, /api/auth/*.

Do:
- Register a normal account with email and password.
- Sign in with email and password.
- Admin signs in with ADMIN_EMAIL and ADMIN_PASSWORD from .env or environment variables. The admin email does not register on the normal form.
- Cookie savin_session, HttpOnly, Path=/, SameSite=Lax.
- GET /api/auth/me when signed out returns { user: null }.
- Call APIs with credentials: "include".
- Include a show-password control.
- Signed-out users can still view products and simulate.

If this already exists: compare it, fix only gaps.
Do not put the admin password in code or chat.

Done when:
- Register, then sign in.
- /api/auth/me returns user null before sign-in and a user after sign-in.
- A wrong password does not enter.`,
      },
      check: {
        vi: "Gọi /api/auth/me khi chưa đăng nhập, đăng nhập, gọi lại. Thử sai mật khẩu.",
        en: "Call /api/auth/me signed out, sign in, call again. Try a wrong password.",
      },
      lessonIds: ["dang-nhap"],
    },
    {
      id: "c7",
      order: 7,
      title: { vi: "Cổng 7 · Lưu kịch bản", en: "Gate 7 · Save scenarios" },
      weak: { vi: "Lưu dữ liệu giúp tôi.", en: "Save the data for me." },
      why: {
        vi: "Lệnh yếu không nói ai được lưu, lưu ở đâu, người khác có xem được không. Dễ ghi vào RAM, hoặc lộ kịch bản tài khoản khác.",
        en: "The weak command does not say who may save, where it is stored, or whether another user can see it. Data may stay in RAM, or another account's scenario may leak.",
      },
      prompt: {
        vi: `Áp dụng Lệnh 0.

Phạm vi: /kich-ban và /api/scenarios.

Làm:
- Chưa đăng nhập: giả lập vẫn chạy, lưu thì yêu cầu đăng nhập.
- Đã đăng nhập: lưu kịch bản vào tài khoản, xem lại, xóa.
- Có DATABASE_URL thì lưu Neon. Không có thì lưu app/data/store.json.
- Người này không xem hay xóa kịch bản của người khác.

Nếu phần này đã có: đối chiếu, chỉ sửa chỗ lệch.

Xong khi:
- Lưu một kịch bản, tải lại, vẫn thấy.
- Đăng xuất thì không còn danh sách riêng của phiên trước.
- Gọi API lưu khi chưa đăng nhập trả 401.`,
        en: `Apply Command 0.

Scope: /kich-ban and /api/scenarios.

Do:
- Signed out: simulation still runs; saving asks for sign-in.
- Signed in: save a scenario to the account, open it again, delete it.
- If DATABASE_URL is set, store in Neon. Otherwise store in app/data/store.json.
- One user cannot view or delete another user's scenario.

If this already exists: compare it, fix only gaps.

Done when:
- Save a scenario, reload, it is still there.
- Sign out and the private list from the previous session is gone.
- A save API call while signed out returns 401.`,
      },
      check: {
        vi: "Lưu một kịch bản, tải lại, đăng xuất. Thử lưu khi chưa đăng nhập.",
        en: "Save a scenario, reload, sign out. Try saving while signed out.",
      },
      lessonIds: ["luu-va-trien-khai", "co-so-du-lieu"],
    },
    {
      id: "c8",
      order: 8,
      title: { vi: "Cổng 8 · Quản trị", en: "Gate 8 · Admin" },
      weak: { vi: "Làm trang admin.", en: "Make an admin page." },
      why: {
        vi: "Lệnh yếu không nói chỉ admin vào được, và ẩn menu chưa phải khóa cửa. Tài khoản thường vẫn gọi được API.",
        en: "The weak command does not say only admin may enter, and hiding a menu is not a lock. A normal account may still call the API.",
      },
      prompt: {
        vi: `Áp dụng Lệnh 0.

Phạm vi: /quan-tri và /api/admin/*.

Làm:
- Chỉ admin vào được.
- Xem tổng quan, người dùng, kịch bản.
- Giữ hành vi quản trị hiện có của Savin. Không mở rộng tính năng mới.
- Khóa cửa nằm ở API, không chỉ ở menu.

Nếu phần này đã có: đối chiếu, chỉ sửa chỗ lệch.

Xong khi:
- Tài khoản thường vào /quan-tri bị từ chối.
- Admin vào được và thấy dữ liệu.
- API admin khi chưa phải admin trả lỗi quyền.`,
        en: `Apply Command 0.

Scope: /quan-tri and /api/admin/*.

Do:
- Only admin may enter.
- Show overview, users, and scenarios.
- Keep Savin's current admin behavior. Do not add new features.
- The lock lives on the API, not only on the menu.

If this already exists: compare it, fix only gaps.

Done when:
- A normal account is refused at /quan-tri.
- Admin can enter and see data.
- An admin API call that is not admin returns an authorization error.`,
      },
      check: {
        vi: "Vào /quan-tri bằng tài khoản thường, rồi bằng admin. Gọi một API admin khi không phải admin.",
        en: "Open /quan-tri as a normal account, then as admin. Call one admin API while not admin.",
      },
      lessonIds: ["dang-nhap", "loi-moi"],
    },
    {
      id: "c9",
      order: 9,
      title: { vi: "Cổng 9 · Kiểm cả app", en: "Gate 9 · Check the whole app" },
      weak: { vi: "Xong chưa?", en: "Is it done?" },
      why: {
        vi: "Câu hỏi yếu nhận lại lời AI. Cổng này bắt chạy test, lint, build, và tự mở từng trang.",
        en: "The weak question gets the AI's word back. This gate requires tests, lint, build, and opening each page yourself.",
      },
      prompt: {
        vi: `Áp dụng Lệnh 0.

Phạm vi: kiểm, chưa thêm tính năng.

Chạy:
- npm test
- npm run lint
- npm run build

Mở và báo bằng việc đã làm:
- / đổi được VI / EN / VI–EN
- /gia-lap chạy một kịch bản, có bảng từng kỳ, có nút rút hôm nay
- /so-sanh hiện 2 kịch bản
- đăng ký, đăng nhập, lưu kịch bản
- điện thoại: bảng lãi vẫn đọc được

Nếu một mục chưa đạt, sửa mục đó. Không thêm lãi suất thật.`,
        en: `Apply Command 0.

Scope: check, do not add features.

Run:
- npm test
- npm run lint
- npm run build

Open and report from the work done:
- / switches VI / EN / VI–EN
- /gia-lap runs one scenario, with a ledger and Withdraw today
- /so-sanh shows 2 scenarios
- register, sign in, save a scenario
- phone: the interest table stays readable

If one item fails, fix that item. Do not add real rates.`,
      },
      check: {
        vi: "Tự chạy lại test và tự mở các trang. Không lấy báo cáo của AI làm kết quả.",
        en: "Rerun the tests and open the pages yourself. Do not take the AI report as the result.",
      },
      lessonIds: ["doc-cho-lech", "luong-chay"],
    },
  ],
  master: {
    vi: `Áp dụng Lệnh 0.

Nhiệm vụ: đối chiếu web app Savin với luật đã chốt, theo đúng thứ tự cổng 1 đến cổng 9 trong lối tạo app bằng prompt.
Sau mỗi cổng: chạy kiểm, báo kết quả, rồi mới sang cổng kế.
Nếu một cổng chưa đạt, dừng và sửa cổng đó.
Nếu phần đã có và đã khớp luật: ghi đã khớp, không viết lại.

Không làm: lãi suất thật, so sánh 7 ngân hàng thật, chứng chỉ tiền gửi, ngoại tệ, tư vấn gửi ngân hàng nào.
Không đụng lớp học /hoc trừ khi có lệnh riêng.
Không commit.`,
    en: `Apply Command 0.

Task: compare the Savin web app with the locked rules, in gate order 1 through 9 on the prompt-building path.
After each gate: run the check, report the result, then continue.
If a gate fails, stop and fix that gate.
If a part already exists and matches the rules: record that it matches, do not rewrite it.

Do not: real rates, comparison of 7 real banks, certificates of deposit, foreign currency, advice on which bank to use.
Do not touch the /hoc course unless a separate command says so.
Do not commit.`,
  },
  orchestrator: {
    vi: `Áp dụng Lệnh 0.

Vai trò: bạn là AI điều phối cho cổng [ghi số cổng / việc cụ thể]. Không đóng vai hội thoại giả; chia việc theo 3 bước thật:
1. Khảo sát và kế hoạch: đọc các file liên quan, nêu danh sách file sẽ sửa, phần đứng yên, và câu hỏi còn mơ hồ (nếu có). Dừng chờ nhà chỉ huy duyệt nếu đụng quy tắc tính lãi, cơ sở dữ liệu, hoặc đăng nhập/phân quyền.
2. Thực thi: chỉ AI chính sửa code trong đúng phạm vi được giao. Không để hai agent sửa chung một file.
3. Thẩm định độc lập: gọi một agent khác (chỉ đọc, không sửa file) đối chiếu thay đổi với luật đã chốt, rồi chạy npm test, npm run lint, và kiểm trang thật.

Báo xong chỉ khi có kết quả chạy thật:
- File đã sửa
- Kết quả thẩm định độc lập và test/lint/build
- Cách nhà chỉ huy tự kiểm
Không tự commit.`,
    en: `Apply Command 0.

Role: you are the orchestrator AI for [gate number / specific task]. Do not role-play a fake team meeting; split work into 3 real steps:
1. Explore and plan: read the relevant files, list which files will change, what stays still, and any open questions. Pause for commander approval if the work touches interest rules, the database, or auth/permissions.
2. Execute: only the main AI edits files inside the assigned scope. Never let two agents edit the same file.
3. Independent audit: dispatch a separate read-only agent (no file edits) to compare changes against the locked rules, then run npm test, npm run lint, and verify the live page.

Report done only with real run results:
- Files changed
- Independent audit notes and test/lint/build output
- How the commander can verify
Do not commit.`,
  },
  repair: {
    vi: `Áp dụng Lệnh 0.

Phạm vi: sửa đúng lỗi sau, không làm việc khác.
Lỗi: [dán hiện tượng, trang, đầu vào, số máy đang ra, số kỳ vọng theo savin-locked.mdc]

Làm:
- Tìm hàm và điều kiện if gây ra.
- Sửa hẹp.
- Thêm hoặc sửa test bắt đúng lỗi này.
- Chạy npm test.

Báo: file, hàm, if, test mới, kết quả test.`,
    en: `Apply Command 0.

Scope: fix only the following bug, nothing else.
Bug: [paste the symptom, page, input, engine number, expected number from savin-locked.mdc]

Do:
- Find the function and if condition that cause it.
- Make a narrow fix.
- Add or edit a test that catches this bug.
- Run npm test.

Report: file, function, if, new test, test result.`,
  },
  audit: {
    vi: `Áp dụng Lệnh 0.

Phạm vi: đọc và thẩm định, không sửa file.

Đối chiếu savin-locked.mdc với máy tính lãi và trang giả lập.
Mỗi phát hiện phải có: đầu vào, số theo quy tắc, số máy, file, hàm, if, mức độ.
Không viết "máy sai" chung chung.
Không đề xuất lấy lãi suất thật.`,
    en: `Apply Command 0.

Scope: read and audit, do not edit files.

Compare savin-locked.mdc with the interest engine and the simulate page.
Each finding must have: input, rule number, engine number, file, function, if, severity.
Do not write "the engine is wrong" in general.
Do not propose fetching real rates.`,
  },
  finish: [
    { vi: "Viết được một lệnh có luật, phạm vi, việc làm, và cổng kiểm.", en: "You can write a command with rules, scope, work, and a check gate." },
    { vi: "Chỉ được chỗ prompt yếu sẽ làm Cursor lệch.", en: "You can point to where a weak prompt would send Cursor off course." },
    { vi: "Giao được một cổng, rồi tự kiểm bằng test hoặc bằng trang.", en: "You can hand over one gate, then check it with a test or a page." },
    { vi: "Không nhận lời AI báo xong làm kết quả.", en: "You do not take the AI saying done as the result." },
  ],
}
