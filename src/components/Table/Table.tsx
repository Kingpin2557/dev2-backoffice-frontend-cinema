import "./Table.css";

type TableProps<T extends object> = {
  data: T[];
  renderers?: Partial<Record<keyof T, (value: unknown) => React.ReactNode>>;
};

function Table<T extends object>({ data, renderers }: TableProps<T>) {
  if (data.length === 0) return null;

  const headers = Object.keys(data[0]);
  const rows = data.map((item) => Object.values(item));

  return (
    <table>
      <thead>
        <tr>
          {headers.map((header, i) => (
            <th key={i} scope="col">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((cells, i) => (
          <tr key={i}>
            <th scope="row">{cells[0]}</th>
            {cells.slice(1).map((cell, j) => {
              const key = headers[j + 1] as keyof T;
              const renderer = renderers?.[key];
              return <td key={j}>{renderer ? renderer(cell) : String(cell)}</td>;
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;
