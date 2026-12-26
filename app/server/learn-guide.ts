import type { Pair } from "./learn-content.js"
import { LEARN_PROMPT, type LearnGuidePrompt } from "./learn-prompt.js"

export type { LearnGuidePrompt }

export type LearnGuideLink = { to: string; label: Pair }

export type LearnGuideMission = {
  id: string
  order: number
  title: Pair
  doFirst: Pair
  lessonIds: string[]
  doneWhen: Pair[]
  spark: Pair
}

export type LearnGuideSession = {
  id: string
  order: number
  title: Pair
  doFirst: Pair
  read: Pair
  lessonIds: string[]
  output: Pair
}

export type LearnGuideLoop = {
  id: string
  order: number
  title: Pair
  doFirst: Pair
  ask: Pair
  verify: Pair
  lessonIds: string[]
  doneWhen: Pair[]
  output: Pair
}

export type LearnGuideFast = {
  intent: Pair
  rules: Pair[]
  rhythm: Pair[]
  loops: LearnGuideLoop[]
  finish: Pair[]
}

export type LearnGuide = {
  intent: Pair
  rules: Pair[]
  rhythm: Pair[]
  missions: LearnGuideMission[]
  sessions: LearnGuideSession[]
  finish: Pair[]
  links: LearnGuideLink[]
  fast: LearnGuideFast
  prompt: LearnGuidePrompt
}

export const LEARN_GUIDE: LearnGuide = {
  intent: {
    vi: "Học bằng cách dùng Savin trước, rồi mở đúng bài. Mỗi buổi lần theo một việc người dùng làm. Số liệu giả lập, không dùng để gửi tiền thật.",
    en: "Learn by using Savin first, then opening the matching lesson. Each session follows one user action. Figures are simulated, not for a real deposit.",
  },
  rules: [
    { vi: "Mở app trước, đọc bài sau.", en: "Open the app first, then read the lesson." },
    { vi: "Mỗi buổi chọn một việc: chạy giả lập, lưu kịch bản, hoặc nhận lời mời.", en: "Each session picks one job: run a simulation, save a scenario, or accept an invite." },
    { vi: "Mỗi buổi viết bốn ô: vào, quy tắc, ra, chỗ lưu.", en: "Each session writes four boxes: input, rules, output, storage." },
    { vi: "Mỗi buổi chỉ đúng một file và một hàm.", en: "Each session points to one file and one function." },
    { vi: "Xong một nhiệm vụ thì dừng. Không đọc thêm cho đủ số trang.", en: "Stop when a mission is done. Do not keep reading just to finish pages." },
  ],
  rhythm: [
    { vi: "10 phút làm trên app", en: "10 minutes in the app" },
    { vi: "20 phút đọc một hoặc hai bài", en: "20 minutes reading one or two lessons" },
    { vi: "10 phút làm bài tập", en: "10 minutes on the practice" },
    { vi: "5 phút ghi lại bằng lời của mình", en: "5 minutes writing it in your own words" },
  ],
  missions: [
    {
      id: "m1",
      order: 1,
      title: { vi: "Savin là gì, code nằm đâu", en: "What Savin is, and where the code lives" },
      doFirst: {
        vi: "Mở trang chủ, chạy một giả lập, so hai kịch bản.",
        en: "Open the home page, run one simulation, compare two scenarios.",
      },
      lessonIds: ["ho-so", "cay-thu-muc", "ngon-ngu-du-lieu", "cach-viet"],
      doneWhen: [
        { vi: "Nói được Savin giải bài toán nào.", en: "You can say which problem Savin solves." },
        { vi: "Chỉ được app/src, app/server, và app/api.", en: "You can point to app/src, app/server, and app/api." },
        { vi: "Nói được Savin viết bằng module, hàm, và component.", en: "You can say Savin is written as modules, functions, and components." },
      ],
      spark: {
        vi: "Bạn đang dùng app, rồi mới mở đúng thư mục vừa dùng.",
        en: "You use the app, then open the folder you just used.",
      },
    },
    {
      id: "m2",
      order: 2,
      title: { vi: "Một cú bấm đi những đâu", en: "Where one click goes" },
      doFirst: {
        vi: "Mở DevTools tab Mạng. Mở trang, chạy giả lập, đăng nhập. Đánh số request.",
        en: "Open the Network tab. Open a page, run a simulation, sign in. Number the requests.",
      },
      lessonIds: ["luong-chay", "khoi-dong", "dinh-tuyen", "form-gia-lap"],
      doneWhen: [
        { vi: "Vẽ được luồng mở trang tới /api/auth/me.", en: "You can draw page open through /api/auth/me." },
        { vi: "Nói được giả lập chạy trên trình duyệt, không gọi API lãi.", en: "You can say simulation runs in the browser and does not call an interest API." },
        { vi: "Nói được lưu kịch bản cần cookie.", en: "You can say saving a scenario needs the cookie." },
      ],
      spark: {
        vi: "Mỗi request trên tab Mạng là một bước trên sơ đồ.",
        en: "Each Network request is one step on the diagram.",
      },
    },
    {
      id: "m3",
      order: 3,
      title: { vi: "Máy tính lãi như một cuốn sổ", en: "The interest engine as a ledger" },
      doFirst: {
        vi: "Mở 5.000.000, gửi thêm sau 5 ngày, rút một phần. Vẽ lot nào bị lấy trước. Rồi bấm Rút hôm nay.",
        en: "Open 5,000,000, add money after 5 days, withdraw a part. Draw which lot is taken first. Then press Withdraw today.",
      },
      lessonIds: ["thuat-toan", "may-tinh", "lich-va-dong", "vong-ngay"],
      doneWhen: [
        { vi: "Nói được ngày gửi có lãi, ngày tất toán không có lãi.", en: "You can say the deposit day earns and the settlement day does not." },
        { vi: "Chỉ được làm tròn đồng, 0,5 lên.", en: "You can point to rounding to the dong, with 0.5 going up." },
        { vi: "Vẽ được rút theo FIFO.", en: "You can draw a FIFO withdrawal." },
      ],
      spark: {
        vi: "Mỗi dòng bảng là một ngày trên sổ.",
        en: "Each ledger row is one day on the book.",
      },
    },
    {
      id: "m4",
      order: 4,
      title: { vi: "Ai được làm gì, dữ liệu nằm hàng nào", en: "Who may act, and which row holds the data" },
      doFirst: {
        vi: "Đăng xuất, gọi /api/auth/me. Đăng nhập, lưu một kịch bản. Vẽ bốn bảng và mũi tên khóa.",
        en: "Sign out and call /api/auth/me. Sign in and save one scenario. Draw the four tables and key arrows.",
      },
      lessonIds: ["dang-nhap", "luu-va-trien-khai", "co-so-du-lieu"],
      doneWhen: [
        { vi: "Tách được đăng nhập và phân quyền.", en: "You can separate sign-in from authorization." },
        { vi: "Chỉ được users.id và scenarios.user_id.", en: "You can point to users.id and scenarios.user_id." },
        { vi: "Nói được cookie không có bảng phiên.", en: "You can say the cookie has no session table." },
      ],
      spark: {
        vi: "Lưu một kịch bản xong, bạn chỉ được đúng hàng vừa sinh ra.",
        en: "After saving a scenario, you point to the row that was just written.",
      },
    },
    {
      id: "m5",
      order: 5,
      title: { vi: "Đọc như người thẩm định", en: "Read like an auditor" },
      doFirst: {
        vi: "Chạy đúng một phát hiện ở bài đọc chỗ lệch. Nếu là admin: tạo lời mời, nhận bằng tài khoản thường, thử lại link bằng tài khoản khác.",
        en: "Run one finding from the mismatch lesson. If you are admin: create an invite, redeem it with a normal account, then try the link with another account.",
      },
      lessonIds: ["doc-cho-lech", "loi-moi"],
      doneWhen: [
        { vi: "Viết được một phát hiện có đầu vào, số quy tắc, số máy, hàm, và if.", en: "You can write a finding with input, rule number, engine number, function, and if." },
        { vi: "Giải thích được vì sao link mời chỉ dùng một lần.", en: "You can explain why an invite link works once." },
        { vi: "Nói được ẩn menu chưa phải khóa cửa.", en: "You can say hiding a menu is not a lock." },
      ],
      spark: {
        vi: "Bài cuối là bắt chỗ quy tắc và code chưa khớp, hoặc bắt một cửa khóa thật.",
        en: "The last mission is catching where a rule and the code diverge, or catching a real lock.",
      },
    },
  ],
  sessions: [
    {
      id: "s1",
      order: 1,
      title: { vi: "Buổi 1 · Chạy một giả lập", en: "Session 1 · Run one simulation" },
      doFirst: { vi: "Chạy một giả lập trên trang Giả lập.", en: "Run one simulation on the Simulate page." },
      read: { vi: "Bài 1 và bài 2", en: "Lessons 1 and 2" },
      lessonIds: ["ho-so", "cay-thu-muc"],
      output: { vi: "Bốn ô vào / quy tắc / ra / chỗ lưu", en: "Four boxes: input / rules / output / storage" },
    },
    {
      id: "s2",
      order: 2,
      title: { vi: "Buổi 2 · Đổi ngôn ngữ, mở file", en: "Session 2 · Switch language, open a file" },
      doFirst: { vi: "Đổi VI / EN, rồi mở DevTools.", en: "Switch VI / EN, then open DevTools." },
      read: { vi: "Bài 3 và bài 4", en: "Lessons 3 and 4" },
      lessonIds: ["ngon-ngu-du-lieu", "cach-viet"],
      output: { vi: "Một câu: file này xuất hàm, kiểu, hay component", en: "One sentence: this file exports a function, a type, or a component" },
    },
    {
      id: "s3",
      order: 3,
      title: { vi: "Buổi 3 · Đánh số request", en: "Session 3 · Number the requests" },
      doFirst: { vi: "Tab Mạng khi mở trang và khi giả lập.", en: "Network tab while opening a page and while simulating." },
      read: { vi: "Bài 5 và bài 7", en: "Lessons 5 and 7" },
      lessonIds: ["luong-chay", "khoi-dong"],
      output: { vi: "Sơ đồ request có đánh số", en: "A numbered request diagram" },
    },
    {
      id: "s4",
      order: 4,
      title: { vi: "Buổi 4 · Đổi lãi suất", en: "Session 4 · Change the rate" },
      doFirst: { vi: "Đổi lãi suất, bấm Rút hôm nay.", en: "Change the rate, press Withdraw today." },
      read: { vi: "Bài 8 và bài 9", en: "Lessons 8 and 9" },
      lessonIds: ["dinh-tuyen", "form-gia-lap"],
      output: { vi: "draft đổi gì, simulate trả gì", en: "What draft changed, what simulate returned" },
    },
    {
      id: "s5",
      order: 5,
      title: { vi: "Buổi 5 · Gửi góp và rút", en: "Session 5 · Add money and withdraw" },
      doFirst: { vi: "Gửi góp lệch ngày, rút một phần.", en: "Add money on a later day, withdraw a part." },
      read: { vi: "Bài 6 và bài 10", en: "Lessons 6 and 10" },
      lessonIds: ["thuat-toan", "may-tinh"],
      output: { vi: "FIFO trên giấy", en: "FIFO on paper" },
    },
    {
      id: "s6",
      order: 6,
      title: { vi: "Buổi 6 · Một dòng trên sổ", en: "Session 6 · One ledger row" },
      doFirst: { vi: "Đối chiếu một dòng bảng với lịch.", en: "Match one ledger row to the calendar." },
      read: { vi: "Bài 11 và bài 12", en: "Lessons 11 and 12" },
      lessonIds: ["lich-va-dong", "vong-ngay"],
      output: { vi: "Ngày nào có lãi, ngày nào không", en: "Which day earns, which day does not" },
    },
    {
      id: "s7",
      order: 7,
      title: { vi: "Buổi 7 · Đăng nhập và lưu", en: "Session 7 · Sign in and save" },
      doFirst: { vi: "Đăng xuất, đăng nhập, lưu một kịch bản.", en: "Sign out, sign in, save one scenario." },
      read: { vi: "Bài 13 và bài 14", en: "Lessons 13 and 14" },
      lessonIds: ["dang-nhap", "luu-va-trien-khai"],
      output: { vi: "/api/auth/me trước và sau", en: "/api/auth/me before and after" },
    },
    {
      id: "s8",
      order: 8,
      title: { vi: "Buổi 8 · Vẽ bốn bảng", en: "Session 8 · Draw four tables" },
      doFirst: { vi: "Lưu thêm một kịch bản.", en: "Save one more scenario." },
      read: { vi: "Bài 15", en: "Lesson 15" },
      lessonIds: ["co-so-du-lieu"],
      output: { vi: "Sơ đồ bốn bảng và khóa", en: "A diagram of four tables and keys" },
    },
    {
      id: "s9",
      order: 9,
      title: { vi: "Buổi 9 · Một phiếu thẩm định", en: "Session 9 · One audit note" },
      doFirst: { vi: "Chạy một phát hiện ở bài đọc chỗ lệch.", en: "Run one finding from the mismatch lesson." },
      read: { vi: "Bài 16", en: "Lesson 16" },
      lessonIds: ["doc-cho-lech"],
      output: { vi: "Một phiếu thẩm định", en: "One audit note" },
    },
    {
      id: "s10",
      order: 10,
      title: { vi: "Buổi 10 · Cửa lớp học", en: "Session 10 · The course door" },
      doFirst: {
        vi: "Tài khoản thường: mở /hoc khi chưa được mời. Admin: tạo link, nhận bằng tài khoản thường, thử lại bằng tài khoản khác.",
        en: "Normal account: open /hoc before an invite. Admin: create a link, redeem it with a normal account, then try another account.",
      },
      read: { vi: "Bài 17", en: "Lesson 17" },
      lessonIds: ["loi-moi"],
      output: { vi: "Link dùng một lần, quyền còn sau khi đăng nhập lại", en: "The link works once; access remains after signing in again" },
    },
  ],
  finish: [
    { vi: "Chạy giả lập và nói đầu vào đi qua hàm nào.", en: "Run a simulation and say which function the input passes through." },
    { vi: "Chỉ chỗ lưu form, ngôn ngữ, phiên, kịch bản, và bài học.", en: "Point to where the form, language, session, scenario, and lessons are stored." },
    { vi: "Đăng nhập, lưu kịch bản, chỉ user_id trên bảng.", en: "Sign in, save a scenario, and point to user_id on the table." },
    { vi: "Giải thích vì sao ẩn menu Lớp học chưa phải khóa cửa.", en: "Explain why hiding the Course menu is not a lock." },
    { vi: "Viết một phát hiện có số, có hàm, có điều kiện.", en: "Write a finding with a number, a function, and a condition." },
  ],
  links: [
    { to: "/gia-lap", label: { vi: "Mở giả lập", en: "Open the simulator" } },
    { to: "/so-sanh", label: { vi: "Mở so sánh", en: "Open compare" } },
    { to: "/dang-nhap?next=/hoc", label: { vi: "Mở đăng nhập", en: "Open sign-in" } },
  ],
  fast: {
    intent: {
      vi: "Đi nhanh: AI chỉ đường, bạn chạy app và đối chứng. Mỗi vòng lần một việc đến cùng. Chỉ mở bài khi phiếu chưa viết được. Số liệu giả lập, không dùng để gửi tiền thật.",
      en: "Fast path: the AI points, you run the app and check. Each loop follows one job to the end. Open a lesson only when the note will not write. Figures are simulated, not for a real deposit.",
    },
    rules: [
      { vi: "AI được đề xuất file và hàm. Bạn phải mở đúng file đó.", en: "The AI may suggest a file and a function. You must open that file." },
      { vi: "Số lãi lấy từ bảng giả lập. Lời AI chưa phải kết quả.", en: "Interest figures come from the simulation table. The AI wording is not the result." },
      { vi: "Quy tắc trên trang giả lập thắng lời AI.", en: "The rules on the simulation page win over the AI." },
      { vi: "AI nói khác bảng hoặc khác quy tắc thì ghi một phát hiện.", en: "If the AI disagrees with the table or the rules, write a finding." },
      { vi: "Vòng này để hiểu và thẩm định. Không nhờ AI sửa máy tính lãi.", en: "This loop is for understanding and auditing. Do not ask the AI to change the interest engine." },
    ],
    rhythm: [
      { vi: "8 phút làm trên app", en: "8 minutes in the app" },
      { vi: "12 phút hỏi AI ba câu", en: "12 minutes asking the AI three questions" },
      { vi: "25 phút tự đối chứng", en: "25 minutes checking yourself" },
      { vi: "15 phút viết phiếu", en: "15 minutes writing the note" },
      { vi: "Mở bài khi phiếu chưa viết được", en: "Open a lesson when the note will not write" },
    ],
    loops: [
      {
        id: "f1",
        order: 1,
        title: { vi: "Vòng 1 · App và cây thư mục", en: "Loop 1 · The app and the folder tree" },
        doFirst: {
          vi: "Chạy một giả lập, so hai kịch bản, đổi VI / EN.",
          en: "Run one simulation, compare two scenarios, switch VI / EN.",
        },
        ask: {
          vi: "Việc này bắt đầu ở file nào, dữ liệu đi qua hàm nào, chỗ lưu nằm đâu.",
          en: "Which file starts this job, which function the data passes through, and where it is stored.",
        },
        verify: {
          vi: "Mở app/src, app/server, và app/api. Nói được Savin viết bằng module, hàm, và component.",
          en: "Open app/src, app/server, and app/api. Say that Savin is written as modules, functions, and components.",
        },
        lessonIds: ["ho-so", "cay-thu-muc", "ngon-ngu-du-lieu", "cach-viet"],
        doneWhen: [
          { vi: "Chỉ được ba thư mục chính.", en: "You can point to the three main folders." },
          { vi: "Viết được bốn ô cho một lần giả lập.", en: "You can write the four boxes for one simulation." },
          { vi: "Phiếu có một câu: AI nói gì, mình kiểm ra gì.", en: "The note has one line: what the AI said, and what you checked." },
        ],
        output: { vi: "Phiếu vòng 1 đã đối chứng", en: "A checked loop-1 note" },
      },
      {
        id: "f2",
        order: 2,
        title: { vi: "Vòng 2 · Một cú bấm", en: "Loop 2 · One click" },
        doFirst: {
          vi: "Mở tab Mạng. Mở trang, chạy giả lập, đăng nhập. Đánh số request.",
          en: "Open the Network tab. Open a page, run a simulation, sign in. Number the requests.",
        },
        ask: {
          vi: "Cú bấm này có gọi API không, request nào chạy trước, cookie đi cùng request nào.",
          en: "Does this click call an API, which request runs first, and which request carries the cookie.",
        },
        verify: {
          vi: "Vẽ luồng mở trang tới /api/auth/me. Nói được giả lập chạy trên trình duyệt.",
          en: "Draw page open through /api/auth/me. Say that simulation runs in the browser.",
        },
        lessonIds: ["luong-chay", "khoi-dong", "dinh-tuyen", "form-gia-lap"],
        doneWhen: [
          { vi: "Sơ đồ request có đánh số.", en: "You have a numbered request diagram." },
          { vi: "Tách được giả lập trên trình duyệt và lưu cần cookie.", en: "You can separate browser simulation from saving, which needs the cookie." },
        ],
        output: { vi: "Phiếu vòng 2 đã đối chứng", en: "A checked loop-2 note" },
      },
      {
        id: "f3",
        order: 3,
        title: { vi: "Vòng 3 · Sổ lãi", en: "Loop 3 · The interest ledger" },
        doFirst: {
          vi: "Mở 5.000.000, gửi thêm sau 5 ngày, rút một phần. Rồi bấm Rút hôm nay.",
          en: "Open 5,000,000, add money after 5 days, withdraw a part. Then press Withdraw today.",
        },
        ask: {
          vi: "Ngày nào có lãi, lot nào bị rút trước, hàm nào tính lãi ngày.",
          en: "Which day earns, which lot is withdrawn first, and which function computes daily interest.",
        },
        verify: {
          vi: "Đối số trên bảng từng kỳ với lịch. Vẽ FIFO trên giấy.",
          en: "Match ledger rows to the calendar. Draw FIFO on paper.",
        },
        lessonIds: ["thuat-toan", "may-tinh", "lich-va-dong", "vong-ngay"],
        doneWhen: [
          { vi: "Nói được ngày gửi có lãi, ngày tất toán không có lãi.", en: "You can say the deposit day earns and the settlement day does not." },
          { vi: "Chỉ được làm tròn đồng, 0,5 lên.", en: "You can point to rounding to the dong, with 0.5 going up." },
          { vi: "Vẽ được rút theo FIFO.", en: "You can draw a FIFO withdrawal." },
        ],
        output: { vi: "Phiếu vòng 3 đã đối chứng", en: "A checked loop-3 note" },
      },
      {
        id: "f4",
        order: 4,
        title: { vi: "Vòng 4 · Cửa và thẩm định", en: "Loop 4 · The door and the audit" },
        doFirst: {
          vi: "Đăng xuất, gọi /api/auth/me, đăng nhập, lưu một kịch bản. Chạy một phát hiện ở bài đọc chỗ lệch.",
          en: "Sign out, call /api/auth/me, sign in, save one scenario. Run one finding from the mismatch lesson.",
        },
        ask: {
          vi: "Ai được lưu, hàng nào vừa sinh ra, if nào làm máy lệch quy tắc.",
          en: "Who may save, which row was just written, and which if makes the engine leave the rule.",
        },
        verify: {
          vi: "Chỉ users.id và scenarios.user_id. Viết phát hiện có số, có hàm, có if.",
          en: "Point to users.id and scenarios.user_id. Write a finding with a number, a function, and an if.",
        },
        lessonIds: ["dang-nhap", "luu-va-trien-khai", "co-so-du-lieu", "doc-cho-lech", "loi-moi"],
        doneWhen: [
          { vi: "Tách được đăng nhập và phân quyền.", en: "You can separate sign-in from authorization." },
          { vi: "Chỉ được user_id trên kịch bản vừa lưu.", en: "You can point to user_id on the scenario just saved." },
          { vi: "Viết được một phát hiện có đầu vào, số quy tắc, số máy, hàm, và if.", en: "You can write a finding with input, rule number, engine number, function, and if." },
        ],
        output: { vi: "Phiếu vòng 4 đã đối chứng", en: "A checked loop-4 note" },
      },
    ],
    finish: [
      { vi: "Chạy giả lập và nói đầu vào đi qua hàm nào, sau khi đã mở file.", en: "Run a simulation and say which function the input passes through, after opening the file." },
      { vi: "Chỉ chỗ lưu form, ngôn ngữ, phiên, và kịch bản.", en: "Point to where the form, language, session, and scenario are stored." },
      { vi: "Đối được một số trên bảng với quy tắc trên trang.", en: "You can match one table number to the rule on the page." },
      { vi: "Viết được một chỗ AI nói lệch, kèm số bạn tự chạy.", en: "You can write one place where the AI diverged, with a number you ran yourself." },
    ],
  },
  prompt: LEARN_PROMPT,
}

export function missionForLesson(lessonId: string) {
  return LEARN_GUIDE.missions.find((mission) => mission.lessonIds.includes(lessonId)) ?? null
}

export function loopForLesson(lessonId: string) {
  return LEARN_GUIDE.fast.loops.find((loop) => loop.lessonIds.includes(lessonId)) ?? null
}
