type ReasonFormProps = {
  form: {
    reasonOldToOffice: string;
  };
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
};

export default function ReasonForm({
  form,
  handleChange,
  handleSubmit,
}: ReasonFormProps) {
  return (
    <form onSubmit={handleSubmit} style={{ padding: 20 }}>
      異動前住居から勤務公署までの距離が60km未満の場合、その理由：
      <input
        type="text"
        name="reasonOldToOffice"
        value={form.reasonOldToOffice}
        onChange={handleChange}
        style={{ width: "300px" }}
      />
      <button type="submit">保存</button>
    </form>
  );
}
