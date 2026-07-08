type Field =
  | {
      type: "text";
      name: string;
      label: string;
      required?: boolean;
    }
  | {
      type: "image";
      name: string;
      label: string;
      required?: boolean;
    }
  | {
      type: "list";
      name: string;
      label: string;
    };

type DynamicFormProps = {
  fields: Field[];
};

export default function DynamicForm({ fields }: DynamicFormProps) {
  return (
    <form>
      {fields.map((field) => {
        switch (field.type) {
          case "text":
            return (
              <div key={field.name}>
                <label>{field.label}</label>
                <input
                  type="text"
                  name={field.name}
                  required={field.required}
                />
              </div>
            );

          case "image":
            return (
              <div key={field.name}>
                <label>{field.label}</label>
                <input
                  type="file"
                  accept="image/*"
                  name={field.name}
                  required={field.required}
                />
              </div>
            );

          case "list":
            return (
              <div key={field.name}>
                <label>{field.label}</label>
                <table>
                  <thead>
                    <tr>
                      <th>名前</th>
                      <th>役職</th>
                    </tr>
                  </thead>
                  <tbody>{/* 従業員一覧 */}</tbody>
                </table>
              </div>
            );

          default:
            return null;
        }
      })}

      <button type="submit">送信</button>
    </form>
  );
}
