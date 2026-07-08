import { TextField, ImageField, ListField } from "./Fields";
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
            return <TextField key={field.name} field={field} />;

          case "image":
            return <ImageField key={field.name} field={field} />;

          case "list":
            return <ListField key={field.name} field={field} />;

          default:
            return null;
        }
      })}

      <button type="submit">送信</button>
    </form>
  );
}
