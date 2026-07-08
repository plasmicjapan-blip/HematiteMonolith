type Qualification = {
  _id?: string;
  name: string;
  acquiredDate: string;
  registeredDate: string;
};

type UserForm = {
  office: string;
  birthDate: string;
  address: string;
  oldAddress: string;
  phoneNumber: string;
  enteredDate: string;
  qualifications: Qualification[];
  isMarried: boolean;
  marriedDate: string;
  spouseName: string;
  spouseAddress: string;
  spouseDate: string;
  spouseBirthday: string;
};

export default function UserEditForm({
  form,
  setForm,
}: {
  form: UserForm;
  setForm: (f: UserForm) => void;
}) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleQualificationChange = (
    index: number,
    field: keyof Qualification,
    value: string
  ) => {
    const updated = [...form.qualifications];
    updated[index][field] = value;
    setForm({ ...form, qualifications: updated });
  };

  const addQualification = () => {
    setForm({
      ...form,
      qualifications: [
        ...form.qualifications,
        { name: "", acquiredDate: "", registeredDate: "" },
      ],
    });
  };

  const removeQualification = async (qid: string | undefined, name: string) => {
    const token = localStorage.getItem("token");

    if (!qid) {
      await fetch(
        `http://localhost:5050/api/auth/qualificationByName/${name}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const updated = form.qualifications.filter((q) => q.name !== name);
      setForm({ ...form, qualifications: updated });
      return;
    }

    await fetch(`http://localhost:5050/api/auth/qualification/${qid}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    const updated = form.qualifications.filter((q) => q._id !== qid);
    setForm({ ...form, qualifications: updated });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    await fetch("http://localhost:5050/api/auth/updateStatus", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: 20 }}>
      <label>
        勤務公署:
        <input type="text" name="office" value={form.office} onChange={handleChange} />
      </label>

      <br />

      <label>
        誕生日:
        <input type="date" name="birthDate" value={form.birthDate} onChange={handleChange} />
      </label>

      <br />

      <label>
        住所:
        <input type="text" name="address" value={form.address} onChange={handleChange} />
      </label>

      <br />

      <label>
        異動前住居:
        <input type="text" name="oldAddress" value={form.oldAddress} onChange={handleChange} />
      </label>

      <br />

      <label>
        電話番号:
        <input type="text" name="phoneNumber" value={form.phoneNumber} onChange={handleChange} />
      </label>

      <br />

      <label>
        入職年月日:
        <input type="date" name="enteredDate" value={form.enteredDate} onChange={handleChange} />
      </label>

      <hr />

      <h3>保有資格</h3>

      {form.qualifications.map((q, index) => (
        <div key={q._id ?? index} style={{ marginBottom: 10 }}>
          <input
            type="text"
            placeholder="資格名"
            value={q.name}
            onChange={(e) =>
              handleQualificationChange(index, "name", e.target.value)
            }
          />

          <input
            type="date"
            placeholder="取得日"
            value={q.acquiredDate}
            onChange={(e) =>
              handleQualificationChange(index, "acquiredDate", e.target.value)
            }
          />

          <input
            type="date"
            placeholder="登録日"
            value={q.registeredDate}
            onChange={(e) =>
              handleQualificationChange(index, "registeredDate", e.target.value)
            }
          />

          <button type="button" onClick={() => removeQualification(q._id, q.name)}>
            削除
          </button>
        </div>
      ))}

      <button type="button" onClick={addQualification}>
        資格を追加
      </button>

      <hr />

      <label>
        結婚している:
        <input
          type="checkbox"
          name="isMarried"
          checked={form.isMarried}
          onChange={handleChange}
        />
      </label>

      <br />

      <label>
        結婚日:
        <input
          type="date"
          name="marriedDate"
          value={form.marriedDate}
          onChange={handleChange}
        />
      </label>

      <br />

      <label>
        配偶者名:
        <input
          type="text"
          name="spouseName"
          value={form.spouseName}
          onChange={handleChange}
        />
      </label>

      <br />

      <label>
        配偶者の住所:
        <input
          type="text"
          name="spouseAddress"
          value={form.spouseAddress}
          onChange={handleChange}
        />
      </label>

      <br />

      <label>
        結婚情報更新日:
        <input
          type="date"
          name="spouseDate"
          value={form.spouseDate}
          onChange={handleChange}
        />
      </label>

      <br />

      <label>
        配偶者の誕生日:
        <input
          type="date"
          name="spouseBirthday"
          value={form.spouseBirthday}
          onChange={handleChange}
        />
      </label>

      <hr />

      <button type="submit">保存</button>
    </form>
  );
}
