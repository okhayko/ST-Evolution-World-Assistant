export type TabKey = 'overview' | 'api' | 'global' | 'flows' | 'debug' | 'history';

export type TabMeta = {
  key: TabKey;
  label: string;
};

export type FieldHelpMeta = {
  key: string;
  label: string;
  shortHelp: string;
  detailHelp: string;
  placeholder?: string;
  isAdvanced?: boolean;
};

export const PANEL_TABS: TabMeta[] = [
  { key: 'overview', label: 'Tổng quan' },
  { key: 'api', label: 'Cấu hình API' },
  { key: 'global', label: 'Cấu hình chung' },
  { key: 'flows', label: 'Cấu hình Luồng' },
  { key: 'history', label: 'Lịch sử' },
  { key: 'debug', label: 'Gỡ lỗi' },
];

const FIELD_HELP_LIST: FieldHelpMeta[] = [
  {
    key: 'enabled',
    label: 'Công tắc tổng',
    shortHelp: 'Khi tắt sẽ không chặn gửi tin và không thực thi các luồng công việc thế giới động.',
    detailHelp: 'Khuyến nghị nên bật xác thực trong một cửa sổ chat đơn lẻ trước. Nếu có bất thường, hãy tắt công tắc tổng để khôi phục nhanh chóng.',
  },
  {
    key: 'dispatch_mode',
    label: 'Chế độ điều phối',
    shortHelp: 'Song song sẽ yêu cầu tất cả các luồng cùng lúc, nối tiếp sẽ thực hiện theo thứ tự.',
    detailHelp: 'Trong chế độ nối tiếp, luồng sau có thể đọc kết quả của luồng trước; chế độ song song nhanh hơn, nhưng các xung đột sẽ được hợp nhất dựa trên độ ưu tiên và thứ tự.',
  },
  {
    key: 'workflow_chat_context_mode',
    label: 'Ngữ cảnh chat của Luồng',
    shortHelp: 'Quyết định lịch sử chat của luồng ưu tiên đọc kết quả đã qua xử lý của vật chủ hay đọc trực tiếp chat gốc.',
    detailHelp:
      '“Tương thích xử lý vật chủ” sẽ ưu tiên dùng kết quả getChatMessages hiện tại của Tavern, nhưng nếu phát hiện đóng gói nén chat, nó sẽ tự động lùi về ctx.chat gốc; “Ưu tiên chat gốc” mặc định đọc trực tiếp chat gốc, phù hợp để cùng tồn tại với các script nén tin nhắn lân cận.',
  },
  {
    key: 'after_reply_delay_seconds',
    label: 'Độ trễ sau phản hồi',
    shortHelp: 'Sau khi AI phản hồi xong, chờ bao nhiêu giây trước khi bắt đầu luồng EW vòng này.',
    detailHelp: 'Chỉ có tác dụng với chuỗi “Cập nhật sau phản hồi”. Dùng để giảm áp lực tức thời khi 3 luồng công việc cùng lúc chiếm dụng băng thông API, hỗ trợ số thập phân.',
    placeholder: '0',
    isAdvanced: true,
  },
  {
    key: 'strip_workflow_image_blocks',
    label: 'Lọc khối hình ảnh',
    shortHelp: 'Trước khi gửi lịch sử chat cho AI của luồng, tự động loại bỏ các khối <image>…</image> do plugin vẽ hình chèn vào.',
    detailHelp:
      'Chỉ ảnh hưởng đến bản sao ngữ cảnh gửi cho AI của luồng, không sửa đổi hiển thị tin nhắn gốc trong Tavern. Khuyến nghị nên bật; chỉ tắt nếu luồng của bạn thực sự cần đọc nội dung gốc của các khối hình ảnh này.',
    isAdvanced: true,
  },
  {
    key: 'auto_reroll_max_attempts',
    label: 'Số lần Reroll tự động',
    shortHelp: 'Sau khi luồng thất bại, tự động reroll thêm tối đa bao nhiêu lần.',
    detailHelp:
      'Chỉ có tác dụng khi chiến lược thất bại chọn “Tự động reroll”, biểu thị số lần chạy bổ sung sau lần thất bại đầu tiên. Đặt là 1 tương đương với bản cũ “thử lại một lần khi lỗi”; đặt là 3 sẽ thử tối đa 1 lần chạy đầu + 3 lần reroll tự động.',
    placeholder: '1',
    isAdvanced: true,
  },
  {
    key: 'auto_reroll_interval_seconds',
    label: 'Khoảng cách Reroll tự động',
    shortHelp: 'Chờ thêm bao nhiêu giây giữa hai lần reroll tự động.',
    detailHelp:
      'Chỉ có tác dụng khi chiến lược thất bại chọn “Tự động reroll”. Đặt là 0 để reroll ngay lập tức; đặt là 5 để chờ 5 giây sau mỗi lần lỗi trước khi reroll tiếp, nhằm tạo thời gian đệm cho mô hình hoặc gateway.',
    placeholder: '0',
    isAdvanced: true,
  },
  {
    key: 'parallel_dispatch_interval_seconds',
    label: 'Khoảng cách song song',
    shortHelp: 'Trong chế độ song song, các luồng thứ 2, 3... trong cùng đợt có cố tình gửi muộn vài giây không.',
    detailHelp:
      'Đây không phải reroll tự động, cũng không phải thực thi lặp lại, mà là khoảng cách gửi lệch pha của nhiều luồng trong cùng một vòng. 0 nghĩa là gửi đồng thời; ví dụ đặt là 1, luồng 1 gửi ngay, luồng 2 gửi sau 1 giây, luồng 3 gửi sau 2 giây. Khuyến nghị để là 0, chỉ tăng lên khi API cần giảm tải đỉnh.',
    placeholder: '0',
    isAdvanced: true,
  },
  {
    key: 'serial_dispatch_interval_seconds',
    label: 'Khoảng cách nối tiếp',
    shortHelp: 'Trong chế độ nối tiếp, chờ thêm bao nhiêu giây sau khi mỗi luồng hoàn thành trước khi gửi luồng tiếp theo.',
    detailHelp: 'Phù hợp với các API giới hạn tốc độ nghiêm ngặt. Khoảng cách này chỉ thêm vào giữa hai luồng nối tiếp nhau, luồng đầu tiên vẫn tuân theo “Độ trễ sau phản hồi” hoặc thực thi ngay.',
    placeholder: '0',
    isAdvanced: true,
  },
  {
    key: 'total_timeout_ms',
    label: 'Tổng thời gian chờ',
    shortHelp: 'Giới hạn thời gian tiêu tốn tối đa cho toàn bộ vòng luồng (mili giây).',
    detailHelp: 'Quá thời gian này sẽ coi là thất bại và dừng lượt gửi này. Khuyến nghị không nhỏ hơn giá trị timeout lớn nhất của các luồng đang bật.',
  },
  {
    key: 'gate_ttl_ms',
    label: 'Thời hạn Gating',
    shortHelp: 'Thời gian hiệu lực (mili giây) để loại bỏ trùng lặp và chống gửi lặp lại trong chuỗi gửi tin.',
    detailHelp: 'Dùng để ngăn chặn việc click liên tục hoặc các sự kiện lặp lại kích hoạt cùng một vòng luồng công việc, đặt quá ngắn có thể dẫn đến thực thi lặp lại.',
  },
  {
    key: 'dynamic_entry_prefix',
    label: 'Tiền tố mục Động',
    shortHelp: 'Tiền tố tên được sử dụng khi ghi các mục động (Dynamic Entries).',
    detailHelp: 'Các mục upsert/toggle/delete trả về từ bên ngoài thường nên nằm dưới tiền tố này để dễ nhận diện và dọn dẹp.',
    placeholder: 'EW/Dyn/',
  },
  {
    key: 'controller_entry_prefix',
    label: 'Tiền tố mục Điều khiển',
    shortHelp: 'Tiền tố tên cho các mục EJS điều khiển, mỗi luồng sẽ tạo ra một mục với tên: Tiền tố + Tên luồng.',
    detailHelp:
      'Ví dụ nếu tiền tố là "EW/Controller/", luồng mang tên "Kiểm tra môi trường" sẽ ghi vào mục "EW/Controller/Kiểm tra môi trường". Các luồng độc lập với nhau, không ghi đè lẫn nhau.',
    placeholder: 'EW/Controller/',
  },
  {
    key: 'floor_binding_enabled',
    label: 'Liên kết tầng',
    shortHelp: 'Khi bật, các mục do luồng công việc ghi vào sẽ được liên kết với tầng chat hiện tại.',
    detailHelp: 'Khi xóa một tầng, các mục EW/Dyn/ liên kết với tầng đó sẽ tự động được dọn dẹp, giúp thực hiện cơ chế “xóa tầng = hoàn tác thay đổi”.',
  },
  {
    key: 'auto_cleanup_orphans',
    label: 'Tự động dọn dẹp mục rác',
    shortHelp: 'Tự động phát hiện và dọn dẹp các mục EW/Dyn/ không có chủ khi chuyển đổi chat.',
    detailHelp: 'Khi bật, script sẽ quét Worldbook khi sự kiện CHAT_CHANGED kích hoạt và loại bỏ các mục rác không còn liên kết với bất kỳ tầng nào.',
  },
  {
    key: 'snapshot_storage',
    label: 'Lưu trữ Snapshot',
    shortHelp: 'Kiểm soát việc lưu trữ vật phẩm của tầng trong trường dữ liệu tin nhắn hay lưu ra tệp máy chủ.',
    detailHelp:
      'Chế độ tệp sẽ lưu snapshot tầng, bản ghi thực thi và gói suy luận lại vào tệp máy chủ, tin nhắn chỉ giữ lại tham chiếu nhẹ và tóm tắt; phù hợp cho chat dài và lượng luồng lớn. Chế độ dữ liệu tin nhắn trực quan hơn, dễ dàng xem nội dung đầy đủ trực tiếp trong dữ liệu tin nhắn khi rà soát lỗi. Sau khi chuyển đổi, có thể nhấn “Đồng bộ Snapshot” để di chuyển dữ liệu hiện có.',
  },
  {
    key: 'hide_settings.affect_workflow_context',
    label: 'Ẩn giới hạn ngữ cảnh Luồng',
    shortHelp: 'Kiểm soát việc “Giữ lại N tin mới nhất” có đồng thời giới hạn số tầng chat mà luồng đọc được hay không.',
    detailHelp:
      'Khi tắt, việc ẩn chỉ tác dụng với AI phản hồi chính, không giới hạn số tầng ngữ cảnh của luồng; ví dụ luồng cấu hình 8 tầng, cài đặt ẩn là 4 tầng, luồng vẫn có thể đọc 8 tầng. Khi bật, luồng sẽ giống như phản hồi chính, chỉ có thể đọc các tầng gần nhất không bị ẩn.',
  },
  {
    key: 'failure_policy',
    label: 'Chiến lược thất bại',
    shortHelp: 'Cách xử lý khi một luồng công việc thất bại.',
    detailHelp:
      'Thất bại dừng ngay: Ngừng tạo AI và báo lỗi. Im lặng tiếp tục: Hiển thị cảnh báo nhưng AI vẫn tạo như thường. Tự động reroll: Tự động chạy bù theo số lần và khoảng cách đã cấu hình, nếu vẫn lỗi mới dừng. Chỉ thông báo: Chỉ hiện thông báo, không ảnh hưởng quá trình tạo.',
    isAdvanced: true,
  },
  {
    key: 'workflow_timing',
    label: 'Thời điểm thực thi',
    shortHelp: 'Chọn thực hiện luồng trước khi AI phản hồi, hay cập nhật thế giới động sau khi AI phản hồi.',
    detailHelp:
      'Cập nhật sau phản hồi: Chế độ mặc định, để phản hồi chính trả về trước, sau đó thực thi luồng EW dựa trên tin nhắn assistant mới nhất, không gây nghẽn hội thoại. Chặn trước phản hồi: Dùng chuỗi cũ, thực thi luồng trước khi gửi cho AI, và kết hợp với chiến lược cho phép tin gốc để quyết định có tiếp tục gửi tin người dùng gốc hay không.',
    isAdvanced: true,
  },
  {
    key: 'reroll_scope',
    label: 'Phạm vi Reroll',
    shortHelp: 'Kiểm soát nút reroll sẽ chạy lại toàn bộ tầng hiện tại, phần thất bại của tầng hiện tại, hay chạy lại hàng loạt tất cả các tầng lỗi trong chat.',
    detailHelp:
      'Tất cả luồng: Chạy lại từ đầu toàn bộ các luồng liên kết với tầng hiện tại, kết quả đầy đủ và ổn định nhất. Chỉ các luồng thất bại: Giữ lại kết quả thành công lần trước của tầng hiện tại, chỉ thử lại phần lỗi; nếu tầng đó không có bản ghi lỗi, nút sẽ báo không cần reroll. Hàng đợi thất bại: Quét hàng loạt tất cả các tầng sau phản hồi vẫn đang ghi nhận lỗi trong chat hiện tại và chỉ thử lại phần lỗi của chúng theo thứ tự, phù hợp để cứu vãn sau khi chạy một hàng đợi dài.',
    isAdvanced: true,
  },
  {
    key: 'intercept_release_policy',
    label: 'Cơ chế cho phép tin gốc',
    shortHelp: 'Tin nhắn người dùng gốc bị EW chặn có tự động tiếp tục gửi sau khi luồng kết thúc hay không.',
    detailHelp:
      'Chỉ cho phép khi thành công: Tùy chọn mặc định, chỉ sau khi luồng thành công mới tiếp tục gửi tin người dùng gốc cho AI. Luôn cho phép: Bất kể luồng thành công hay thất bại đều tiếp tục gửi tin gốc. Không bao giờ tự động cho phép: EW xử lý xong sẽ không tự động gửi, để bạn tự quyết định thủ công.',
    isAdvanced: true,
  },
  {
    key: 'api_preset.name',
    label: 'Tên cấu hình API',
    shortHelp: 'Dùng để nhận diện và chọn cấu hình API này trong Luồng.',
    detailHelp: 'Khuyến nghị đặt tên theo mục đích sử dụng, ví dụ “API Trích xuất cốt truyện”, “API Cập nhật quan hệ”.',
  },
  {
    key: 'api_preset.mode',
    label: 'Chế độ API',
    shortHelp: 'Chọn chế độ “API tùy chỉnh” hoặc “Bộ kết nối Tavern”.',
    detailHelp:
      'Chế độ API tùy chỉnh yêu cầu bạn điền URL/Key/Model; chế độ Bộ kết nối Tavern sẽ sử dụng trực tiếp API chính và model hiện tại của Tavern mà không cần cấu hình thêm.',
  },
  {
    key: 'api_preset.api_source',
    label: 'Loại kênh',
    shortHelp: 'Chỉ định cấu hình API này sẽ được chuyển tiếp theo ngữ nghĩa kênh vật chủ nào.',
    detailHelp:
      'OpenAI / Tương thích tùy chỉnh: Phù hợp với hầu hết các điểm cuối tương thích OpenAI. Claude / Gemini / Mistral / DeepSeek / xAI / Moonshot: Sẽ đi qua kênh provider gốc tương ứng của SillyTavern. OpenRouter sẽ gửi qua kênh tương thích và tự động bổ sung các header khuyến nghị.',
  },
  {
    key: 'api_preset.api_url',
    label: 'URL API',
    shortHelp: 'Địa chỉ giao diện được sử dụng trong chế độ API tùy chỉnh.',
    detailHelp: 'Vui lòng điền địa chỉ API cơ sở, không tự nối thêm /chat/completions, /messages hoặc /models, plugin sẽ tự động bổ sung theo kênh.',
    placeholder: 'https://api.example.com/v1',
  },
  {
    key: 'api_preset.api_key',
    label: 'API Key',
    shortHelp: 'Trường xác thực tùy chọn, sẽ được đưa vào header Authorization.',
    detailHelp: 'Chỉ điền nếu phía máy chủ của bạn yêu cầu. Giao diện hiển thị dưới dạng ô mật khẩu, nhưng vẫn khuyến nghị dùng key có giới hạn.',
  },
  {
    key: 'api_preset.model',
    label: 'Mô hình',
    shortHelp: 'Tên mô hình cụ thể cần gọi trong chế độ API tùy chỉnh.',
    detailHelp: 'Có thể nhập thủ công hoặc điền URL/Key trước rồi nhấn “Tải danh sách mô hình” để chọn tự động.',
    placeholder: 'gpt-4o-mini',
  },
  {
    key: 'api_preset.headers_json',
    label: 'Header bổ sung',
    shortHelp: 'Có thể đính kèm các HTTP header tùy chỉnh (đối tượng JSON).',
    detailHelp: 'Chủ yếu dùng cho các kênh tương thích tùy chỉnh và OpenRouter. Các kênh gốc như Claude / Gemini sẽ không tiêu thụ các header bổ sung ở đây.',
    placeholder: '{"X-Token":"value"}',
  },
  {
    key: 'flow.enabled',
    label: 'Công tắc Luồng',
    shortHelp: 'Chỉ những luồng được bật mới tham gia điều phối.',
    detailHelp: 'Khi tắt, cấu hình luồng vẫn được giữ lại nhưng sẽ không yêu cầu API bên ngoài và không tham gia hợp nhất kết quả.',
  },
  {
    key: 'flow.name',
    label: 'Tên',
    shortHelp: 'Chỉ dùng để bạn nhận diện luồng này trên giao diện.',
    detailHelp: 'Khuyến nghị dùng tên có ý nghĩa nghiệp vụ, ví dụ “Trích xuất cốt truyện”, “Cập nhật quan hệ”.',
  },
  {
    key: 'flow.id',
    label: 'ID Luồng',
    shortHelp: 'Trường flow.id trong thân yêu cầu (request body), phải là duy nhất trong cấu hình luồng hiện tại.',
    detailHelp: 'Thân phản hồi sẽ mang flow_id tương ứng. ID trùng lặp sẽ gây khó khăn cho việc gỡ lỗi và xác định vị trí hợp nhất.',
  },
  {
    key: 'flow.api_preset_id',
    label: 'Mẫu cấu hình API',
    shortHelp: 'Chọn mẫu cấu hình API mà luồng này sẽ sử dụng.',
    detailHelp: 'Luồng chỉ chịu trách nhiệm về các tham số nghiệp vụ, còn địa chỉ giao diện/xác thực/header được đọc thống nhất từ mẫu có sẵn.',
  },
  {
    key: 'flow.priority',
    label: 'Độ ưu tiên',
    shortHelp: 'Dùng để quyết định khi có xung đột hợp nhất kết quả từ nhiều luồng.',
    detailHelp: 'Hợp nhất theo thứ tự ưu tiên giảm dần; cùng độ ưu tiên thì luồng sau sẽ ghi đè luồng trước theo thứ tự danh sách.',
  },
  {
    key: 'flow.run_every_n_floors',
    label: 'Khoảng cách tầng tự động',
    shortHelp: 'Điều khiển luồng này tự động thực thi sau mỗi bao nhiêu tầng tương ứng, 1 nghĩa là thực thi ở mọi tầng.',
    detailHelp:
      'Chỉ có tác dụng với kích hoạt tự động; chạy thủ công, reroll, suy luận lại lịch sử đều không tham gia vào phán đoán khoảng cách này. Khi cập nhật sau phản hồi sẽ đếm theo tầng AI; khi chặn trước phản hồi sẽ đếm theo tầng người dùng. Ví dụ đặt là 3, nó sẽ chỉ tự động chạy ở các tầng thứ 3, 6, 9.',
  },
  {
    key: 'flow.timeout_ms',
    label: 'Thời gian chờ',
    shortHelp: 'Thời gian tiêu tốn tối đa cho một yêu cầu luồng đơn lẻ (mili giây).',
    detailHelp: 'Quá thời gian chờ sẽ dẫn đến luồng đó thất bại. Chiến lược thất bại được cố định là dừng gửi, vì vậy hãy thiết lập giá trị hợp lý.',
  },
  {
    key: 'flow.context_turns',
    label: 'Số tầng ngữ cảnh',
    shortHelp: 'Số lượng tầng tin nhắn lịch sử gửi cho luồng này.',
    detailHelp: 'Giá trị càng lớn ngữ cảnh càng đầy đủ nhưng payload cũng lớn hơn. Khuyến nghị điều chỉnh theo chi phí ngữ cảnh của mô hình.',
  },
  {
    key: 'flow.dyn_write.mode',
    label: 'Chế độ ghi Dyn',
    shortHelp: 'Quyết định nội dung trả về lần này là thay thế toàn bộ hay bổ sung/đối chiếu theo danh sách.',
    detailHelp:
      'Ghi đè: Dùng trực tiếp kết quả lần này thay thế nội dung cũ. Chỉ thêm: Chỉ thêm các mục mới vào danh sách, không xóa mục cũ. Thêm bớt: Coi danh sách trả về lần này là trạng thái mục tiêu, thừa thì xóa, thiếu thì bù.',
  },
  {
    key: 'flow.dyn_write.activation_mode',
    label: 'Chế độ kích hoạt Dyn',
    shortHelp: 'Quyết định Dyn chỉ lưu trữ cho Controller dùng hay tự bản thân nó có hiệu lực ngay.',
    detailHelp:
      'Kho bộ điều khiển: Các mục luôn ở trạng thái "đèn đỏ", chỉ đóng vai trò kho dữ liệu, việc đưa vào thực tế vẫn qua Controller. Kích hoạt trực tiếp Worldbook: Các mục sẽ được bật trực tiếp và tham gia khớp Worldbook của Tavern theo các quy tắc từ khóa, vị trí, xác suất bên dưới.',
  },
  {
    key: 'flow.dyn_write.profile.comment',
    label: 'Ghi chú Dyn',
    shortHelp: 'Ghi chú giải thích cho bản thân xem.',
    detailHelp: 'Phần này chủ yếu dùng để đánh dấu mục đích của mục, luồng nguồn hoặc ghi chú thủ công, thuận tiện cho việc rà soát sau này, không ảnh hưởng đến nội dung chính.',
  },
  {
    key: 'flow.dyn_write.profile.strategy.type',
    label: 'Loại chiến lược',
    shortHelp: 'Mục sử dụng phương thức kích hoạt nào để tham gia Worldbook.',
    detailHelp: 'Điền mã chiến lược mà Worldbook của Tavern nhận diện. Phổ biến nhất là `constant` (luôn hiện diện); các giá trị khác điền theo quy tắc Tavern hỗ trợ.',
  },
  {
    key: 'flow.dyn_write.profile.strategy.scan_depth',
    label: 'Độ sâu quét',
    shortHelp: 'Kiểm soát mục này quét sâu bao nhiêu, hoặc có theo cài đặt chung không.',
    detailHelp: 'Phổ biến nhất là `same_as_global`, nghĩa là đi theo thiết lập toàn cục của Tavern. Bạn cũng có thể điền số hoặc các giá trị khác Tavern hỗ trợ.',
  },
  {
    key: 'flow.dyn_write.profile.probability',
    label: 'Xác suất',
    shortHelp: 'Phần trăm xác suất mục này được chọn khớp.',
    detailHelp: '100 nghĩa là luôn cho phép khớp. Chỉ thực sự tham gia phán đoán kích hoạt trong chế độ “Kích hoạt trực tiếp Worldbook”; ở chế độ kho lưu trữ nó chỉ được lưu lại.',
  },
  {
    key: 'flow.dyn_write.profile.position.type',
    label: 'Loại vị trí',
    shortHelp: 'Quyết định đoạn Dyn này được chèn vào vị trí đại khái nào trong gợi ý.',
    detailHelp:
      'Thường dùng nhất là “Đặt trước thiết lập nhân vật”, tức là chèn trước phần nội dung chính của thẻ nhân vật. Các tùy chọn khác dùng để chèn gần ví dụ hội thoại, gần ghi chú tác giả, hoặc nhét vào lịch sử theo độ sâu chat.',
  },
  {
    key: 'flow.dyn_write.profile.position.role',
    label: 'Vai trò chèn',
    shortHelp: 'Nội dung Worldbook này sẽ được chèn với tư cách là ai.',
    detailHelp: 'Thông thường chọn `system` là ổn định nhất, cũng có thể đổi thành `user` hoặc `assistant` tùy nhu cầu.',
  },
  {
    key: 'flow.dyn_write.profile.position.depth',
    label: 'Độ sâu chèn',
    shortHelp: 'Kiểm soát khoảng cách từ vị trí chèn đến tin nhắn hiện tại.',
    detailHelp: 'Thông thường giữ ở 0 là đủ dùng. Chỉ khi bạn hiểu rõ mình đang điều chỉnh hành vi chiều sâu của Tavern Worldbook mới cần sửa giá trị này.',
  },
  {
    key: 'flow.dyn_write.profile.position.order',
    label: 'Thứ tự chèn',
    shortHelp: 'Thứ tự trước sau của nhiều mục trong cùng một vị trí.',
    detailHelp: 'Giá trị càng dễ dùng để phân biệt trước sau. Bạn có thể hiểu nó là “trọng số sắp xếp”, dùng để ổn định thứ tự chèn của nhiều Dyn.',
  },
  {
    key: 'flow.dyn_write.profile.strategy.keys',
    label: 'Từ khóa chính',
    shortHelp: 'Từ khóa kích hoạt chính, được tham khảo ưu tiên nhất khi khớp.',
    detailHelp: 'Hỗ trợ phân cách bằng dấu phẩy hoặc xuống dòng. Sau khi lưu sẽ tự động sắp xếp thành mảng từ khóa.',
  },
  {
    key: 'flow.dyn_write.profile.strategy.keys_secondary.keys',
    label: 'Từ khóa phụ',
    shortHelp: 'Từ khóa kích hoạt bổ trợ, dùng để bổ sung điều kiện khớp chi tiết hơn.',
    detailHelp: 'Khi từ khóa chính chưa đủ tinh tế, có thể bổ sung từ khóa phụ ở đây, rồi quyết định cách chúng có hiệu lực qua quy tắc khớp bên dưới.',
  },
  {
    key: 'flow.dyn_write.profile.strategy.keys_secondary.logic',
    label: 'Logic từ khóa phụ',
    shortHelp: 'Quy tắc phán đoán giữa các từ khóa phụ.',
    detailHelp: '`and_any` nghĩa là chỉ cần khớp một từ, `and_all` là phải khớp tất cả, `not_any` là khớp một từ sẽ loại trừ, `not_all` là khớp tất cả mới loại trừ.',
  },
  {
    key: 'flow.dyn_write.profile.extra.group',
    label: 'Nhóm',
    shortHelp: 'Chỉ định một tên nhóm cho mục này.',
    detailHelp: 'Nhóm cho phép một loạt các Dyn cùng loại tham gia chấm điểm, liên kết hoặc loại trừ lẫn nhau trong Tavern. Nếu bạn chưa dùng đến nhóm, hãy để trống.',
  },
  {
    key: 'flow.dyn_write.profile.extra.groupWeight',
    label: 'Trọng số nhóm',
    shortHelp: 'Trọng số của mục này trong việc chấm điểm nhóm.',
    detailHelp: 'Chỉ thực sự ảnh hưởng đến kết quả khớp khi chấm điểm nhóm được bật; nếu không nó chỉ lưu cấu hình này mà không có tác dụng trực tiếp.',
  },
  {
    key: 'flow.dyn_write.profile.effect.sticky',
    label: 'Sticky (Kéo dài)',
    shortHelp: 'Duy trì thêm bao nhiêu lượt sau khi đã khớp.',
    detailHelp: 'Để trống nghĩa là không thiết lập. Bạn có thể hiểu là “số lượt duy trì”, chỉ có tác dụng trong chế độ kích hoạt trực tiếp Worldbook.',
  },
  {
    key: 'flow.dyn_write.profile.effect.cooldown',
    label: 'Cooldown (Hồi chiêu)',
    shortHelp: 'Hồi chiêu bao nhiêu lượt sau khi khớp, trong thời gian đó sẽ không kích hoạt lại.',
    detailHelp: 'Để trống nghĩa là không thiết lập. Phù hợp cho những mục Dyn không muốn xuất hiện lặp lại liên tục nhiều lượt.',
  },
  {
    key: 'flow.dyn_write.profile.effect.delay',
    label: 'Delay (Trì hoãn)',
    shortHelp: 'Trì hoãn bao nhiêu lượt sau khi thỏa mãn điều kiện mới thực sự có hiệu lực.',
    detailHelp: 'Để trống nghĩa là không thiết lập. Phù hợp cho những mục Dyn cần xuất hiện sau vài lượt.',
  },
  {
    key: 'flow.generation',
    label: 'Tham số tạo văn bản',
    shortHelp: 'Cấu hình các tham số lấy mẫu cốt lõi mà luồng này gửi cho mô hình bên ngoài.',
    detailHelp: 'Nhóm tham số này chỉ thuộc về luồng hiện tại. Dùng để thiết lập độ dài phản hồi, lấy mẫu và chiến lược stream khác nhau cho các luồng khác nhau.',
  },
  {
    key: 'flow.generation.unlock_context_length',
    label: 'Mở khóa độ dài ngữ cảnh',
    shortHelp: 'Khi bật có thể thiết lập thủ công giới hạn token ngữ cảnh.',
    detailHelp: 'Khi tắt sẽ dùng độ dài ngữ cảnh mặc định của mô hình; khi bật hãy đảm bảo giá trị thiết lập nằm trong phạm vi dịch vụ mô hình cho phép.',
  },
  {
    key: 'flow.generation.max_context_tokens',
    label: 'Độ dài ngữ cảnh (token)',
    shortHelp: 'Số lượng token ngữ cảnh tối đa mà luồng này có thể thấy.',
    detailHelp: 'Giá trị càng lớn thông tin lịch sử càng đầy đủ, nhưng chi phí yêu cầu và độ trễ cũng tăng theo.',
  },
  {
    key: 'flow.generation.max_reply_tokens',
    label: 'Độ dài phản hồi tối đa (token)',
    shortHelp: 'Giới hạn độ dài đầu ra tối đa của một lần tạo của luồng này.',
    detailHelp: 'Dùng để ngăn các tác vụ trích xuất đầu ra quá dài, khuyến nghị thiết lập giới hạn chặt chẽ theo mục tiêu nhiệm vụ.',
  },
  {
    key: 'flow.generation.n_candidates',
    label: 'Số lượng phản hồi dự phòng',
    shortHelp: 'Số lượng phản hồi ứng viên yêu cầu mô hình trả về mỗi lần.',
    detailHelp: 'Lớn hơn 1 sẽ tốn kém hơn; các chuỗi phiên bản đầu thường dùng 1 để đảm bảo ổn định và độ trễ thấp.',
  },
  {
    key: 'flow.generation.stream',
    label: 'Truyền phát (Stream)',
    shortHelp: 'Có nhận đầu ra từ mô hình bên ngoài theo phương thức stream hay không.',
    detailHelp: 'Khi bật, phía server có thể vừa tạo vừa trả về; khi tắt sẽ đợi có kết quả đầy đủ rồi mới trả về một lần.',
  },
  {
    key: 'flow.generation.temperature',
    label: 'Nhiệt độ (Temperature)',
    shortHelp: 'Kiểm soát tính ngẫu nhiên của đầu ra, càng cao càng phân tán.',
    detailHelp: 'Các tác vụ trích xuất nên dùng nhiệt độ thấp đến trung bình; tác vụ viết sáng tạo có thể tăng cao phù hợp.',
  },
  {
    key: 'flow.generation.frequency_penalty',
    label: 'Hình phạt tần suất',
    shortHelp: 'Giảm xu hướng mô hình lặp lại cùng một từ ngữ.',
    detailHelp: 'Giá trị càng cao càng ức chế lặp lại, phù hợp cho các luồng có vấn đề lặp lại văn bản dài rõ rệt.',
  },
  {
    key: 'flow.generation.presence_penalty',
    label: 'Hình phạt sự hiện diện',
    shortHelp: 'Khuyến khích mô hình đưa vào các từ ngữ hoặc nội dung mới.',
    detailHelp: 'Tăng phù hợp có thể giảm lặp lại tại chỗ, nhưng quá cao có thể làm giảm tính ổn định của đầu ra.',
  },
  {
    key: 'flow.generation.top_p',
    label: 'Top P',
    shortHelp: 'Ngưỡng lấy mẫu hạt nhân, kiểm soát phạm vi bao phủ xác suất của các từ ứng viên.',
    detailHelp: 'Thường điều chỉnh cùng với nhiệt độ; giá trị càng thấp càng bảo thủ, càng cao càng cởi mở.',
  },
  {
    key: 'flow.behavior',
    label: 'Tham số hành vi',
    shortHelp: 'Cấu hình chiến lược lắp ghép tin nhắn và các công tắc hành vi bổ sung của mô hình.',
    detailHelp: 'Dùng để kiểm soát hành vi tên, xử lý tin nhắn hệ thống, yêu cầu chuỗi tư duy (CoT), v.v. phía mô hình.',
  },
  {
    key: 'flow.behavior.name_behavior',
    label: 'Hành vi tên nhân vật',
    shortHelp: 'Kiểm soát cách nối tên nhân vật trong tin nhắn.',
    detailHelp: 'Các mô hình khác nhau có độ nhạy khác nhau với tiền tố nhân vật, khuyến nghị xác thực từng mục theo mô hình bạn dùng.',
  },
  {
    key: 'flow.behavior.reasoning_effort',
    label: 'Cường độ suy luận',
    shortHelp: 'Thiết lập mức độ suy luận của mô hình (nếu mô hình hỗ trợ).',
    detailHelp: 'Tự động thường ổn định nhất; tăng cường độ có thể làm tăng thời gian và chi phí.',
  },
  {
    key: 'flow.behavior.verbosity',
    label: 'Độ chi tiết (Verbosity)',
    shortHelp: 'Kiểm soát độ chi tiết của đầu ra (nếu mô hình hỗ trợ).',
    detailHelp: 'Chi tiết cao sẽ rườm rà hơn, chi tiết thấp sẽ súc tích hơn. Các tác vụ trích xuất thường dùng auto hoặc low.',
  },
  {
    key: 'flow.prompt_items',
    label: 'Cấu hình gợi ý (Prompt)',
    shortHelp: 'Quản lý các mục gợi ý của luồng, có thể bật tắt và sắp xếp độc lập.',
    detailHelp: 'Mỗi mục gợi ý có thể chỉ định vai trò, bộ kích hoạt, vị trí chèn và nội dung văn bản, cuối cùng được luồng bên ngoài tiêu thụ theo thứ tự.',
  },
  {
    key: 'flow.prompt_item.name',
    label: 'Tên gợi ý',
    shortHelp: 'Tên hiển thị dùng để nhận diện mục gợi ý này.',
    detailHelp: 'Khuyến nghị dùng tên mang ý nghĩa nhiệm vụ, ví dụ “Quy tắc trích xuất cốt truyện”, “Gợi ý phán đoán giai đoạn”.',
  },
  {
    key: 'flow.prompt_item.role',
    label: 'Vai trò gợi ý',
    shortHelp: 'Quyết định loại vai trò của gợi ý này trong mảng tin nhắn.',
    detailHelp: 'Các gợi ý quy tắc chung thường dùng system, các ví dụ hỗ trợ hoặc câu hỏi truy vấn có thể dùng user/assistant.',
  },
  {
    key: 'flow.prompt_item.position',
    label: 'Vị trí chèn',
    shortHelp: 'Quyết định gợi ý được chèn theo kiểu “Tương đối” hay “Trong chat”.',
    detailHelp: 'Kiểu tương đối phù hợp cho các ràng buộc toàn cục ổn định; kiểu trong chat phù hợp cho các gợi ý thay đổi động theo hội thoại.',
  },
  {
    key: 'flow.prompt_item.trigger_types',
    label: 'Bộ kích hoạt',
    shortHelp: 'Giới hạn gợi ý này chỉ có hiệu lực dưới loại kích hoạt nào.',
    detailHelp: 'Mặc định All types nghĩa là mọi kích hoạt đều có hiệu lực, cũng có thể giới hạn riêng theo loại gửi tin, tiếp tục, thử lại, v.v.',
  },
  {
    key: 'flow.prompt_item.content',
    label: 'Nội dung gợi ý',
    shortHelp: 'Nội dung chính của mục gợi ý này.',
    detailHelp: 'Khuyến nghị giữ cho mỗi mục có trách nhiệm rõ ràng, tránh dồn tất cả các ràng buộc vào cùng một mục.',
  },
  {
    key: 'flow.extract_rules',
    label: 'Quy tắc trích xuất',
    shortHelp: 'Trích xuất các đoạn văn bản dựa trên thẻ bắt đầu và kết thúc.',
    detailHelp: 'Mỗi quy tắc bao gồm start/end, kết quả trích xuất sẽ đi vào quy trình xây dựng context của yêu cầu luồng.',
  },
  {
    key: 'flow.exclude_rules',
    label: 'Quy tắc loại trừ',
    shortHelp: 'Loại bỏ các đoạn văn bản không nên gửi đi dựa trên thẻ bắt đầu và kết thúc.',
    detailHelp: 'Thường dùng để loại bỏ phần thinking hoặc nội dung trung gian của hệ thống, giảm nhiễu và giảm nguy cơ rò rỉ.',
  },
  {
    key: 'flow.request_template',
    label: 'Mẫu yêu cầu',
    shortHelp: 'Mở rộng thân yêu cầu tiêu chuẩn bằng JSON merge.',
    detailHelp: 'Dùng để bổ sung các trường bổ sung. Hãy đảm bảo sau khi hợp nhất vẫn thỏa mãn cấu trúc mong đợi của luồng bên ngoài.',
    placeholder: '{"context":{"turns":{{context.turns}}}}',
  },
  {
    key: 'flow.structured_output',
    label: 'Đầu ra cấu trúc',
    shortHelp: 'Yêu cầu mô hình ưu tiên xuất ra đối tượng JSON, phù hợp cho kết quả điều phối luồng.',
    detailHelp:
      'Khi bật, plugin sẽ ưu tiên yêu cầu hậu端 tương thích xuất ra đối tượng JSON; khi chuỗi vật chủ không hỗ trợ truyền trực tiếp json_object, nó sẽ tự động lùi về chế độ tương thích JSON Schema lỏng lẻo.',
  },
  {
    key: 'flow.response_remove_regex',
    label: 'Regex loại bỏ',
    shortHelp: 'Xử lý hậu phản hồi AI: Loại bỏ nội dung khớp (như các thẻ quá trình tư duy).',
    detailHelp: 'Thực hiện trước khi phân giải JSON. Sử dụng biểu thức chính quy để khớp toàn cục và xóa. Để trống nếu không xử lý loại bỏ.',
    placeholder: '<thinking>[\\s\\S]*?</thinking>',
  },
  {
    key: 'flow.response_extract_regex',
    label: 'Regex trích xuất',
    shortHelp: 'Xử lý hậu phản hồi AI: Trích xuất nội dung bên trong các thẻ cụ thể từ phản hồi.',
    detailHelp: 'Thực hiện sau khi đã loại bỏ bằng regex. Sử dụng nội dung của nhóm bắt giữ thứ nhất (group 1). Để trống nếu không xử lý trích xuất.',
    placeholder: '<content>([\\s\\S]*?)</content>',
  },
  {
    key: 'manual_message',
    label: 'Nội dung chạy thủ công',
    shortHelp: 'Nội dung nhập vào khi thực thi thủ công trong chế độ gỡ lỗi.',
    detailHelp: 'Khi để trống sẽ mặc định dùng văn bản của tầng mới nhất, phù hợp để tái hiện nhanh các tình huống thực tế.',
  },
  {
    key: 'import_text',
    label: 'Nhập cấu hình',
    shortHelp: 'Dán đoạn JSON đầy đủ để áp dụng vào cấu hình script hiện tại.',
    detailHelp: 'Sau khi nhập sẽ kiểm tra ngay lập tức và ghi đè thiết lập hiện tại. Khuyến nghị nên xuất bản sao lưu trước khi nhập.',
  },
];

export const FIELD_HELP: Record<string, FieldHelpMeta> = Object.fromEntries(
  FIELD_HELP_LIST.map(meta => [meta.key, meta]),
);

export function getFieldHelp(key: string): FieldHelpMeta | undefined {
  return FIELD_HELP[key];
}
