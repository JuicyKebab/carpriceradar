// Fee table rows from buildFeeTable, each with the source of its figure.
export default function FeeRows({ rows }) {
  return rows.map((r) => (
    <div className="info-row" key={r.k}>
      <dt className="k">{r.k}</dt>
      <dd className="v">
        {r.v}
        {r.src && (
          <>
            <br />
            <span className="faint">
              Source:{" "}
              {r.src.url ? <a href={r.src.url} rel="noopener">{r.src.label}</a> : r.src.label}
            </span>
          </>
        )}
      </dd>
    </div>
  ));
}
