import React, { useState } from "react";

function parseTSV(text) {
	if (!text) return { headers: [], rows: [] };
	const cleaned = text.replace(/\r/g, "");
	const rawRows = cleaned.split("\n").filter((r) => r.trim() !== "");
	if (rawRows.length === 0) return { headers: [], rows: [] };
	const headers = rawRows[0].split("\t").map((h) => h.trim());
	const rows = rawRows.slice(1).map((row) => {
		const cols = row.split("\t");
		const obj = {};
		headers.forEach((h, i) => {
			const key = h || `Column${i + 1}`;
			obj[key] = cols[i] === undefined ? "" : cols[i];
		});
		return obj;
	});
	return { headers, rows };
}

export default function App() {
	const [text, setText] = useState("");
	const [headers, setHeaders] = useState([]);
	const [rows, setRows] = useState([]);
	const [template, setTemplate] = useState("Halo {0}, tagihan anda {1}");
	const [outputText, setOutputText] = useState("");

	function handleParse() {
		const { headers: h, rows: r } = parseTSV(text);
		setHeaders(h);
		setRows(r);
	}

	function handleGenerate() {
		if (!template) {
			setOutputText("");
			return;
		}
		const lines = rows.map((row) => {
			const values = headers.map((h) => row[h] ?? "");
			return template.replace(/\{(\d+)\}/g, (m, idx) => {
				const i = Number(idx);
				return values[i] !== undefined ? values[i] : "";
			});
		});
		setOutputText(lines.join("\n"));
	}

	return (
		<div className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900">
			<div className="mx-auto max-w-6xl space-y-6">
				<div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
					<h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Clipboard Template Generator</h1>
					<p className="mt-2 text-sm text-slate-600">
						Tempel data dari Excel/Google Sheets, parse tabel, lalu generate pesan dengan template seperti{" "}
						<span className="font-semibold text-slate-800">{"{0}"}</span>,{" "}
						<span className="font-semibold text-slate-800">{"{1}"}</span>, dst.
					</p>
				</div>

				<div className="grid gap-6 lg:grid-cols-2">
					<div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
						<div className="mb-3 flex items-center justify-between">
							<h2 className="text-lg font-semibold">Input Data</h2>
							<button
								onClick={handleParse}
								className="inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
							>
								Parse
							</button>
						</div>
						<textarea
							value={text}
							onChange={(e) => setText(e.target.value)}
							placeholder="Tempel data tab-separated (Excel/Sheets)..."
							rows={12}
							className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm outline-none ring-sky-500 transition focus:ring-2"
						/>
					</div>

					<div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
						<h2 className="mb-3 text-lg font-semibold">Template & Output</h2>
						<label className="mb-2 block text-sm font-medium text-slate-700">String Template</label>
						<input
							type="text"
							value={template}
							onChange={(e) => setTemplate(e.target.value)}
							placeholder="Halo {0}, tagihan anda {1}"
							className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-sky-500 transition focus:ring-2"
						/>
						<button
							onClick={handleGenerate}
							className="mt-3 inline-flex items-center rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-500"
						>
							Generate
						</button>

						<label className="mb-2 mt-5 block text-sm font-medium text-slate-700">Output</label>
						<textarea
							value={outputText}
							readOnly
							rows={8}
							className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm outline-none"
						/>
					</div>
				</div>

				<div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
					<h2 className="mb-3 text-lg font-semibold">Parsed Preview</h2>
					{rows.length > 0 ? (
						<div className="overflow-x-auto">
							<table className="min-w-full border-collapse text-sm">
								<thead>
									<tr className="bg-slate-100">
										{headers.map((h, i) => (
											<th key={i} className="border border-slate-200 px-3 py-2 text-left font-semibold text-slate-700">
												{h || `Column ${i + 1}`}
											</th>
										))}
									</tr>
								</thead>
								<tbody>
									{rows.map((row, ri) => (
										<tr key={ri} className="odd:bg-white even:bg-slate-50">
											{headers.map((h, ci) => (
												<td key={ci} className="border border-slate-200 px-3 py-2 align-top text-slate-700">
													{row[h]}
												</td>
											))}
										</tr>
									))}
								</tbody>
							</table>
						</div>
					) : (
						<p className="text-sm text-slate-500">Belum ada data yang diparsing.</p>
					)}
				</div>
			</div>
		</div>
	);
}
