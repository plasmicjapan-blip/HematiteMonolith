// components/Fields.tsx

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

export function TextField({ field }: { field: Field }) {
  if (field.type !== "text") return null;

  return (
    <div>
      <label>{field.label}</label>
      <input type="text" name={field.name} required={field.required} />
    </div>
  );
}

export function ImageField({ field }: { field: Field }) {
  if (field.type !== "image") return null;

  return (
    <div>
      <label>{field.label}</label>
      <input
        type="file"
        accept="image/*"
        name={field.name}
        required={field.required}
      />
    </div>
  );
}

export function ListField({ field }: { field: Field }) {
  if (field.type !== "list") return null;

  return (
    <div>
      <label>{field.label}</label>
      <table>
        <thead>
          <tr>
            <th>名前</th>
            <th>役職</th>
          </tr>
        </thead>
        <tbody>{/* ... */}</tbody>
      </table>
    </div>
  );
}
