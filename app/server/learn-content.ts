export type Pair = { vi: string; en: string }

export type LearnCode = { file: string; excerpt: string }

export type LearnSection = {
  heading: Pair
  body: Pair
  code?: LearnCode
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
          vi: "dates.ts chỉ lo lịch. money.ts chỉ lo làm tròn đồng. products.ts chỉ lo danh mục loại hình. simulate.ts ghép chúng thành máy tính theo ngày. Tách file nhỏ để test được máy tính mà không cần trình duyệt.",
          en: "dates.ts only handles the calendar. money.ts only rounds dong. products.ts only lists products. simulate.ts joins them into a daily engine. Small files let the engine be tested without a browser.",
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
    id: "khoi-dong",
    order: 3,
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
    order: 4,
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
          excerpt: '<Route path="/gia-lap" element={<SimulatePage />} />\n<Route path="/hoc" element={<LearnHomePage />} />\n<Route path="/hoc/moi/:token" element={<LearnInvitePage />} />',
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
    order: 5,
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
          excerpt: "const [draft, setDraft] = useState<ScenarioDraft>(() => loaded ?? freshDraft(productFromQuery(params.get(\"sp\"))))\nconst result = useMemo(() => (ran ? simulate(asInput(draft)) : null), [draft, ran])",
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
    order: 6,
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
    order: 7,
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
    order: 8,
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
          excerpt: "for (let date = from; compareIso(date, toExclusive) < 0; date = addDays(date, 1)) {\n  if (date !== from) applyMoves(book, input, date, demandLike)\n  if (periodStart && maturity) maybeSchedulePay(book, payout, periodStart, maturity, date)\n  const interest = dailyInterest(base, rate)\n}",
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
    order: 9,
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
          vi: "LoginPage gửi email và mật khẩu bằng api(), luôn kèm credentials: include. Máy chủ băm mật khẩu bằng scrypt, so khớp, rồi đặt cookie savin_session. Cookie HttpOnly: JavaScript trên trang không đọc được. SameSite=Lax giảm gửi cookie từ trang khác.",
          en: "LoginPage sends email and password through api(), always with credentials: include. The server hashes with scrypt, compares, then sets the savin_session cookie. HttpOnly means page JavaScript cannot read it. SameSite=Lax reduces cookie sending from other sites.",
        },
        code: {
          file: "app/src/lib/api.ts",
          excerpt: 'const response = await fetch(path, {\n  ...init,\n  credentials: "include",\n  cache: "no-store",\n})',
        },
      },
      {
        heading: { vi: "Phiên là chữ ký, không phải chỗ chứa mật khẩu", en: "A session is a signature, not a password store" },
        body: {
          vi: "session.ts ký payload gồm id người dùng và hạn dùng bằng HMAC-SHA256 với SESSION_SECRET. Mỗi API đọc cookie, kiểm chữ ký, rồi tìm user. GET /api/auth/me khi chưa đăng nhập trả { user: null }, không trả lỗi. Giao diện dựa vào đó để vẽ menu.",
          en: "session.ts signs a payload of user id and expiry with HMAC-SHA256 and SESSION_SECRET. Each API reads the cookie, checks the signature, then finds the user. GET /api/auth/me returns { user: null } when signed out, not an error. The UI uses that to draw the menu.",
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
    order: 10,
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
          vi: "hasDatabase() xem DATABASE_URL. Có thì SQL Neon. Không thì đọc ghi app/data/store.json. Hàm listScenarios, insertUser che chỗ khác nhau. dispatch.ts không cần biết đang dùng kho nào. Đó là abstraction: phần trên gọi việc, phần dưới chọn chỗ cất.",
          en: "hasDatabase() checks DATABASE_URL. If present, Neon SQL. If not, read and write app/data/store.json. Functions such as listScenarios and insertUser hide the difference. dispatch.ts does not need to know which store is live. That is abstraction: the top asks for a job; the bottom picks the cabinet.",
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
    id: "doc-cho-lech",
    order: 11,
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
    order: 12,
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
