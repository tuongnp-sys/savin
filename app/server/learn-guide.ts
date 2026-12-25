import type { Pair } from "./learn-content.js"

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

export type LearnGuide = {
  intent: Pair
  rules: Pair[]
  rhythm: Pair[]
  missions: LearnGuideMission[]
  sessions: LearnGuideSession[]
  finish: Pair[]
  links: LearnGuideLink[]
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
}

export function missionForLesson(lessonId: string) {
  return LEARN_GUIDE.missions.find((mission) => mission.lessonIds.includes(lessonId)) ?? null
}
