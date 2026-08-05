sudo apt update
sudo apt install redis-server
sudo systemctl enable redis-server
sudo systemctl start redis-server

redis-cli ping


Redis:
redis-cli ping


⑤ Hematite を systemd で常駐化（本番 VPS）

sudo nano /etc/systemd/system/hematite.service

[Unit]
Description=Hematite Axum API
After=network.target

[Service]
ExecStart=/opt/hematite/hematite
EnvironmentFile=/opt/hematite/.env
Restart=always

[Install]
WantedBy=multi-user.target


起動：

sudo systemctl enable hematite
sudo systemctl start hematite



sudo apt update
sudo apt install postgresql postgresql-contrib -y
sudo service postgresql start
sudo -u postgres psql
CREATE USER plasmic WITH PASSWORD 'plasmic';
CREATE DATABASE plasmic OWNER plasmic;
export POSTGRES_URL="postgres://plasmic:plasmic@localhost:5432/plasmic"
echo 'export POSTGRES_URL="postgres://plasmic:plasmic@localhost:5432/plasmic"' >> ~/.bashrc
source ~/.bashrc
    // -------------------------
    // MySQL / MariaDB 接続（使うならコメント解除）
    // -------------------------
    // if !mysql_url.is_empty() {
    //     let mysql_pool = MySqlPool::connect(&mysql_url)
    //         .await
    //         .expect("Failed to connect to MySQL/MariaDB");
    //     tracing::info!("Connected to MySQL/MariaDB");
    // }

    // -------------------------
    // MongoDB 接続（使うならコメント解除）
    // -------------------------
    // if !mongo_url.is_empty() {
    //     let mut client_options = ClientOptions::parse(&mongo_url)
    //         .await
    //         .expect("Failed to parse MongoDB URL");
    //     client_options.app_name = Some("Hematite".to_string());
    //
    //     let mongo_client = MongoClient::with_options(client_options)
    //         .expect("Failed to connect to MongoDB");
    //
    //     tracing::info!("Connected to MongoDB");
    // }

    // -------------------------
    // Redis 接続（使うならコメント解除）
    // -------------------------
    // if !redis_url.is_empty() {
    //     let redis_client = redis::Client::open(redis_url)
    //         .expect("Failed to create Redis client");
    //
    //     let mut redis_conn = redis_client
    //         .get_multiplexed_async_connection()
    //         .await
    //         .expect("Failed to connect to Redis");
    //
    //     tracing::info!("Connected to Redis");
    //
    //     let _: () = redis_conn
    //         .set("hematite_status", "OK")
    //         .await
    //         .expect("Failed to write to Redis");
    // }


cargo install sqlx-cli

$env:DATABASE_URL=""
cargo sqlx prepare