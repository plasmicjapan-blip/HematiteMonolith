use mongodb::{Client, options::ClientOptions};
use once_cell::sync::OnceCell;

pub static DB: OnceCell<Client> = OnceCell::new();

pub async fn init_db() {
    let uri = std::env::var("MONGO_URI")
        .unwrap_or("mongodb://root:root@localhost:27017".to_string());

    let options = ClientOptions::parse(&uri).await.unwrap();
    let client = Client::with_options(options).unwrap();

    DB.set(client).ok();
}

pub fn get_db() -> Client {
    DB.get().unwrap().clone()
}
