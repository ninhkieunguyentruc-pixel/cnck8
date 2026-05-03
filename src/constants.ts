
export interface Question {
  q: string;
  o: string[];
  a: number;
}

export const QUESTIONS: Question[] = [
  {q:"Câu 1. Nhà thiết kế chủ yếu làm gì?",o:["Sửa điện","Sáng tạo thiết kế","Lắp điện","Vận hành máy"],a:1},
  {q:"Câu 2. Kĩ sư xây dựng làm gì?",o:["Thiết kế máy","Thiết kế mạch","Thiết kế công trình","Thiết kế trạm điện"],a:2},
  {q:"Câu 3. Khối điều khiển có vai trò?",o:["Cấp điện","Phát hiện môi trường","Xử lý tín hiệu","Biến đổi năng lượng"],a:2},
  {q:"Câu 4. Cảm biến độ ẩm làm gì?",o:["Phát hiện độ ẩm","Cấp điện","Điều khiển tải","Biến đổi điện"],a:0},
  {q:"Câu 5. Cảm biến hồng ngoại dùng để?",o:["Đo ẩm","Đo sáng","Phát hiện chuyển động","Cấp điện"],a:2},
  {q:"Câu 6. Vai trò cảm biến hồng ngoại?",o:["Ánh sáng","Gas","Âm thanh","Hồng ngoại"],a:3},
  {q:"Câu 7. Cảm biến âm thanh làm gì?",o:["Ánh sáng","Nhiệt độ","Âm thanh","Điện"],a:2},
  {q:"Câu 8. Nghề thuộc kĩ thuật điện?",o:["Luyện kim","Kĩ sư điện","Siêu âm","Kết cấu"],a:1},
  {q:"Câu 9. KTV điện làm gì?",o:["Thiết kế hệ thống","Hỗ trợ kĩ thuật","Lắp điện","Sửa xe"],a:1},
  {q:"Câu 10. Nghề không thuộc điện?",o:["KTV kết cấu","Thợ điện","Kĩ sư xây dựng","A và C"],a:3},
  {q:"Câu 11. Nghề KTV điện?",o:["Kĩ sư cơ điện","KTV truyền tải","Kĩ sư điện","Kĩ sư điện tử"],a:1},
  {q:"Câu 12. Nghề kĩ sư điện?",o:["Luyện kim","Cơ điện","Cơ khí","Kết cấu"],a:1},
  {q:"Câu 13. Nghề thuộc điện?",o:["Kim hoàn","Môi trường","KTV điện","Không lưu"],a:2},
  {q:"Câu 14. Không phải thợ điện?",o:["Sửa điện","Lắp ráp điện","Lắp dây điện","Sửa xe"],a:3},
  {q:"Câu 15. Nghề điện phổ biến?",o:["Cơ khí","Lắp điện","Máy công cụ","Thiết kế đồ họa"],a:1},
  {q:"Câu 16. Yêu cầu thợ điện?",o:["Kĩ sư điện","Kĩ sư điện tử","KTV điện","Thợ điện"],a:3},
  {q:"Câu 17. Công việc thợ điện?",o:["Thiết kế","Hỗ trợ","Lắp điện","Sửa xe"],a:2},
  {q:"Câu 18. Nghề sáng tạo không gian?",o:["Kiến trúc sư","KTV điện","KTV điện tử","Thợ điện"],a:0},
  {q:"Câu 19. Yêu cầu kĩ sư điện?",o:["Kĩ sư điện","KTV điện","KTV điện tử","Thợ điện"],a:0},
  {q:"Câu 20. Hỗ trợ kĩ thuật điện?",o:["Kĩ sư điện","KTV điện","Thợ sửa","Thợ điện"],a:1},
  {q:"Câu 21. Đánh giá nghề?",o:["Phẩm chất","Năng lực","Cả hai","Khác"],a:2},
  {q:"Câu 22. Tư duy sáng tạo?",o:["Kĩ sư điện","KTV điện","Thợ điện","B và C"],a:0},
  {q:"Câu 23. Nghề nghiên cứu thiết kế?",o:["Thợ cơ khí","Sửa xe","Kĩ sư điện tử","Thợ điện"],a:2},
  {q:"Câu 24. Nghề thiết kế?",o:["Cơ khí","Sửa xe","Kĩ sư điện tử","Thợ điện"],a:2},
  {q:"Câu 25. Vai trò thiết kế?",o:["Phát triển SP","Phát triển CN","Cả hai","Sai"],a:2},
  {q:"Câu 26. Kĩ sư chế tạo?",o:["Máy móc","Xây dựng","May mặc","Game"],a:0},
  {q:"Câu 27. Thiết kế đa phương tiện?",o:["Máy móc","Xây dựng","May mặc","Game media"],a:3},
  {q:"Câu 28. Đồ họa làm gì?",o:["Máy móc","Xây dựng","Thời trang","Media"],a:3},
  {q:"Câu 29. Thiết kế may mặc?",o:["Máy móc","Xây dựng","May mặc","Media"],a:2},
  {q:"Câu 30. Thiết kế kĩ thuật là?",o:["Giải quyết vấn đề","Kinh doanh","Mua bán","Giáo dục"],a:0},
  {q:"Câu 31. Nghề liên quan thiết kế?",o:["An ninh","Kiến trúc","Thiên văn","Lắp xe"],a:1},
  {q:"Câu 32. Vai trò thiết kế?",o:["Cải tiến SP","Ý tưởng","Nâng chất lượng","Sáng tạo"],a:0},
  {q:"Câu 33. Phát triển công nghệ?",o:["SP mới","Ý tưởng","Quy trình","Sáng tạo"],a:2},
  {q:"Câu 34. Khi đăng kí sáng chế?",o:["Sau hồ sơ","Sau đánh giá","Ngay đầu","Sau sử dụng"],a:1},
  {q:"Câu 35. Đánh giá sản phẩm?",o:["Nguyên mẫu","Mô phỏng","Xem giấy","Cả hai"],a:3},
  {q:"Câu 36. Quy trình đúng?",o:["1-2-3-4","2-1-4-3","2-4-1-3","3-2-1-4"],a:2},
  {q:"Câu 37. Nơi đào tạo?",o:["ĐH","CĐ","Dạy nghề","Tất cả"],a:3},
  {q:"Câu 38. Không liên quan TK?",o:["Nội thất","Cơ khí","Kiến trúc","Vẽ bản đồ"],a:3},
  {q:"Câu 39. Bước cuối?",o:["Ý tưởng","Hồ sơ","Thiết kế","Đánh giá"],a:1},
  {q:"Câu 40. Không thuộc TK?",o:["Ý tưởng","Tài trợ","Đánh giá","Hồ sơ"],a:1}
];
