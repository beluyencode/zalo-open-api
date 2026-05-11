## Plan: Zalo Mini App Partner API Service

Dựng mới một dịch vụ NestJS + TypeScript + Swagger để expose 5 REST API nội bộ bọc quanh Zalo Mini App Partner Open API: tạo mini app, lấy danh sách mini app, lấy chi tiết mini app, deploy mini app, và tạo/cập nhật phương thức thanh toán. Vì repo hiện đang rỗng và tài liệu công khai cho Partner Open API xác nhận rõ scope + tên nhiều operation ở mức SDK, hướng an toàn nhất là thiết kế abstraction cho lớp Zalo client: ưu tiên dùng official Node SDK nếu package/phân phối thực sự dùng được trong môi trường Node hiện tại; nếu SDK không publish rõ ràng hoặc thiếu typings, thay bằng HTTP adapter mà không đổi contract của controller/service.

**Steps**
1. Khởi tạo project NestJS + TypeScript với các dependency nền: @nestjs/common, @nestjs/core, @nestjs/platform-express, @nestjs/config, class-validator, class-transformer, @nestjs/swagger, swagger-ui-express, form-data hoặc giải pháp upload multipart phù hợp, cùng toolchain lint/test cơ bản. Đây là bước chặn cho toàn bộ phần còn lại.
2. Thiết lập bootstrap application: config module, validation pipe global, error filter cơ bản, swagger document, env schema cho PARTNER_ID, PARTNER_API_KEY, webhook/config phụ trợ, và cổng chạy local. Bước này phụ thuộc bước 1.
3. Tạo module tích hợp Zalo riêng gồm interface ZaloPartnerGateway, service/factory khởi tạo client, request signer hoặc SDK adapter, và lớp map lỗi từ Zalo sang HTTP exception nội bộ. Bước này phụ thuộc bước 2.
4. Cài đặt các operation ở integration layer theo tài liệu đã xác nhận: createMiniApp, listMiniApps, getAppInfo, deployMiniApp. Với payment channels, giữ một cổng riêng PaymentChannelsGatewayMethod trong cùng module và trong lúc implement xác nhận tên operation cuối cùng từ SDK/tài liệu runtime trước khi chốt adapter. Bước này phụ thuộc bước 3.
5. Định nghĩa DTO inbound/outbound cho 5 REST API nội bộ, chuẩn hóa validation theo rule của doc Zalo: appName 3-50 ký tự, appDescription 20-500, appCategory enum, miniAppId bắt buộc, offset/limit với limit tối đa 20, deploy nhận file zip, payment channel nhận payload theo schema doc/SDK thực tế. Bước này có thể song song một phần với bước 4 sau khi contract được chốt.
6. Tạo controller/service nghiệp vụ NestJS để expose các endpoint nội bộ. Đề xuất các route: POST /mini-apps, GET /mini-apps, GET /mini-apps/:miniAppId, POST /mini-apps/:miniAppId/deploy, POST /mini-apps/:miniAppId/payment-channels. Service chỉ điều phối DTO -> gateway -> response mapping, không chứa logic transport. Bước này phụ thuộc bước 4 và bước 5.
7. Xử lý upload deploy: nhận file zip qua multipart/form-data ở controller, kiểm tra mime/extension/kích thước cơ bản, chuyển tiếp stream/buffer/file handle sang Zalo gateway theo cách adapter hỗ trợ. Bước này phụ thuộc bước 6.
8. Bổ sung tài liệu sử dụng: file env mẫu, README với cách chạy, biến môi trường, cách mở Swagger, và ví dụ request cho 5 endpoint. Bước này có thể song song với hoàn thiện test.
9. Viết test tập trung cho lớp controller/service và gateway mapping. Ưu tiên unit test cho validation và mapping lỗi; nếu có thể mock transport thì thêm integration test cho từng endpoint nội bộ. Bước này phụ thuộc bước 6 và bước 7.
10. Chạy verification cuối: build, test, lint, smoke test Swagger và thử tay từng endpoint với mock hoặc credentials thật nếu có. Bước này phụ thuộc toàn bộ các bước trên.

**Relevant files**
- d:/Code/zalo-open-api/package.json — khai báo scripts, dependency NestJS, Swagger, validation, upload support
- d:/Code/zalo-open-api/tsconfig.json — cấu hình TypeScript cho NestJS
- d:/Code/zalo-open-api/src/main.ts — bootstrap app, global validation, swagger setup
- d:/Code/zalo-open-api/src/app.module.ts — đăng ký ConfigModule và các feature module
- d:/Code/zalo-open-api/src/config/env.validation.ts — validate biến môi trường bắt buộc
- d:/Code/zalo-open-api/src/modules/zalo/zalo.module.ts — module tích hợp Zalo partner API
- d:/Code/zalo-open-api/src/modules/zalo/zalo.constants.ts — token/provider names cho adapter abstraction
- d:/Code/zalo-open-api/src/modules/zalo/zalo.gateway.ts — interface chuẩn cho các operation Zalo cần dùng
- d:/Code/zalo-open-api/src/modules/zalo/zalo-sdk.gateway.ts hoặc d:/Code/zalo-open-api/src/modules/zalo/zalo-http.gateway.ts — implementation thực tế bằng SDK hoặc HTTP
- d:/Code/zalo-open-api/src/modules/zalo/zalo-error.mapper.ts — map error code/message của Zalo sang HTTP exception
- d:/Code/zalo-open-api/src/modules/mini-apps/mini-apps.module.ts — feature module cho REST API nội bộ
- d:/Code/zalo-open-api/src/modules/mini-apps/mini-apps.controller.ts — 5 endpoint nội bộ yêu cầu bởi user
- d:/Code/zalo-open-api/src/modules/mini-apps/mini-apps.service.ts — orchestration layer giữa controller và Zalo gateway
- d:/Code/zalo-open-api/src/modules/mini-apps/dto/create-mini-app.dto.ts — DTO tạo mini app
- d:/Code/zalo-open-api/src/modules/mini-apps/dto/list-mini-apps.dto.ts — DTO query cho paging danh sách app
- d:/Code/zalo-open-api/src/modules/mini-apps/dto/deploy-mini-app.dto.ts — DTO metadata cho deploy
- d:/Code/zalo-open-api/src/modules/mini-apps/dto/create-payment-channel.dto.ts — DTO cho tạo/cập nhật phương thức thanh toán
- d:/Code/zalo-open-api/.env.example — biến môi trường mẫu
- d:/Code/zalo-open-api/README.md — hướng dẫn setup, chạy, và sample API
- d:/Code/zalo-open-api/test/mini-apps.e2e-spec.ts — smoke tests cho endpoint nội bộ nếu thiết lập e2e

**Verification**
1. Chạy install và build TypeScript/NestJS thành công.
2. Mở Swagger UI và xác nhận có đủ 5 endpoint nội bộ với request/response schema đúng.
3. Gọi thử POST /mini-apps với dữ liệu hợp lệ và xác nhận response map đúng các field appId, appName, error/message từ Zalo.
4. Gọi thử GET /mini-apps?offset=0&limit=10 và xác nhận limit bị chặn tối đa 20, response có total và apps.
5. Gọi thử GET /mini-apps/:miniAppId và xác nhận data object map đúng các field chính như appName, appCategory, appStatus, zaloAppId.
6. Gọi thử POST /mini-apps/:miniAppId/deploy với file zip và metadata, xác nhận luồng multipart hoạt động và trả về versionId, entrypoint.
7. Gọi thử POST /mini-apps/:miniAppId/payment-channels với payload mẫu và xác nhận adapter gọi đúng operation payment channel mà scope apps.create.update.payment.channels cho phép.
8. Chạy unit/e2e tests cho validation, error mapping, và controller happy path.

**Decisions**
- Bao gồm đúng 5 tính năng user yêu cầu; không mở rộng sang publish, request review, webhook consumer, thống kê, hay quản lý version ngoài phần cần thiết cho deploy.
- Framework chốt là NestJS + TypeScript.
- API nội bộ sẽ có Swagger.
- Thiết kế theo adapter abstraction để tránh khóa cứng vào một cách tích hợp Zalo khi tài liệu public hiện xác nhận chắc chắn scope và tên nhiều SDK method, nhưng chưa cho thấy đầy đủ package phân phối Node.js và slug doc payment channel một cách ổn định qua crawl công khai.
- Nếu official Node SDK khả dụng và ổn định, dùng nó trong adapter đầu tiên. Nếu không, chuyển sang HTTP adapter nhưng giữ nguyên interface gateway.
- Đề xuất naming REST nội bộ theo tài nguyên mini-apps thay vì đặt tên route theo verb Zalo để API server dễ dùng hơn.

**Further Considerations**
1. Payment channels: trong pha implement cần xác nhận chính xác schema request/response cuối cùng của operation tạo/cập nhật phương thức thanh toán từ tài liệu partner đầy đủ hoặc artifact SDK trước khi chốt DTO công khai.
2. Credentials/IP allowlist: các API partner chỉ dùng được khi Zalo đã cấp Partner API Key, Partner ID và allowlist IP server; nếu thiếu các giá trị này thì chỉ verify được bằng mock hoặc test local với adapter giả.
3. Deploy artifact: cần thống nhất giới hạn kích thước file zip, nơi lưu tạm file trên server, và có xóa file tạm sau khi forward lên Zalo hay không.