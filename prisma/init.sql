-- Docker 컨테이너 최초 실행 시 자동으로 실행되는 초기화 스크립트
-- MYSQL_DATABASE 환경변수로 myapp_db가 이미 생성되므로
-- 여기서는 추가 설정만 수행합니다

-- 문자셋 확인
ALTER DATABASE myapp_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- myapp_user에 권한 부여 (docker-compose에서 자동 생성됨)
GRANT ALL PRIVILEGES ON myapp_db.* TO 'myapp_user'@'%';
FLUSH PRIVILEGES;
