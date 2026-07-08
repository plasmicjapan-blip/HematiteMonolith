import { useState } from "react";
import {
  SiteAddContainer,
  SiteAddForm,
  FormLabel,
  FormInput,
  StaffList,
  StaffItem,
  SaveButton
} from "../Styles/layout";

export default function SiteAdd() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [selectedStaff, setSelectedStaff] = useState<number[]>([]);

  // ★ 模擬データ（職員一覧）
  const mockStaff = [
    { id: 1, name: "山田太郎" },
    { id: 2, name: "佐藤花子" },
    { id: 3, name: "田中一郎" },
  ];

  const toggleStaff = (id:number) => {
    if (selectedStaff.includes(id)) {
      setSelectedStaff(selectedStaff.filter((s) => s !== id));
    } else {
      setSelectedStaff([...selectedStaff, id]);
    }
  };

  const handleSave = () => {
    const newSite = {
      id: Date.now(),
      name,
      address,
      staff: selectedStaff,
    };

    console.log("保存される現場データ:", newSite);

    alert("現場を追加しました（模擬保存）");

    setName("");
    setAddress("");
    setSelectedStaff([]);
  };

  return (
    <SiteAddContainer>
      <h1>現場追加</h1>

      <SiteAddForm>
        <FormLabel>現場名</FormLabel>
        <FormInput
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="例：◯◯ビル 10F"
        />

        <FormLabel>住所</FormLabel>
        <FormInput
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="例：東京都新宿区西新宿2-8-1"
        />

        {/* Google Maps */}
        {address && (
          <iframe
            width="100%"
            height="250"
            style={{ borderRadius: 12, marginTop: 12 }}
            loading="lazy"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              address
            )}&output=embed`}
          />
        )}

        <FormLabel style={{ marginTop: 20 }}>担当者を選択</FormLabel>
        <StaffList>
          {mockStaff.map((s) => (
            <StaffItem
              key={s.id}
              className={selectedStaff.includes(s.id) ? "selected" : ""}
              onClick={() => toggleStaff(s.id)}
            >
              {s.name}
            </StaffItem>
          ))}
        </StaffList>

        <SaveButton onClick={handleSave}>保存する</SaveButton>
      </SiteAddForm>
    </SiteAddContainer>
  );
}
