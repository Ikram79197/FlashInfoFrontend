// ...existing code...
// ...existing code...
import React from "react";
import { Table, Card } from "antd";
import { useState } from "react";

// Fonction utilitaire pour déterminer le style selon la valeur d'évolution
function getEvolutionStyle(value) {
	if (!value) return {};
	const num = parseFloat(value.replace('%', '').replace(',', '.'));
	if (isNaN(num)) return {};
	if (num < 0) return { background: '#ef4444', color: '#fff', fontWeight: 700, borderRadius: 6, padding: '2px 8px' };
	if (num < 5) return { background: '#fb923c', color: '#fff', fontWeight: 700, borderRadius: 6, padding: '2px 8px' };
	if (num < 100) return { background: '#22c55e', color: '#fff', fontWeight: 700, borderRadius: 6, padding: '2px 8px' };
	return { background: '#15803d', color: '#fff', fontWeight: 700, borderRadius: 6, padding: '2px 8px' };
}


export default function FlashInfo() {
		const [selectedCard, setSelectedCard] = useState(null);

		// Colonnes pour le tableau combiné
		const combinedColumns = [
			{ title: '', dataIndex: 'type', key: 'type', render: (text, record) => <span style={{fontWeight:700, color:'#1e3a8a'}}>{record.type}</span> },
			{ title: "CA du 25/11/2025", dataIndex: "ca_25_11_2025", align: 'right', render: (text, record) => <span style={{fontWeight:700, color:'#1e3a8a'}}>{record.ca_25_11_2025 ? record.ca_25_11_2025 : ''}</span> },
			{ title: "CA du mois de Novembre arrêté au 25/11/2025", dataIndex: "ca_nov_2025", align: 'right', render: (text) => <span style={{fontWeight:700, color:'#1e3a8a'}}>{text}</span> },
			{ title: "CA du mois de Novembre 2024", dataIndex: "ca_nov_2024", align: 'right', render: (text) => <span style={{fontWeight:700, color:'#1e3a8a'}}>{text}</span> },
			{ title: "Taux de remplissage 2025 %", dataIndex: "taux_remplissage", align: 'right', render: (text) => <span style={{background:'#a3c9a8', color:'#1e3a8a', fontWeight:700, borderRadius:6, padding:'2px 8px'}}>{text}</span> },
			{ title: "Year to Date (C.A)", dataIndex: "ytd_ca", align: 'right', render: (text) => <span style={{fontWeight:700, color:'#1e3a8a'}}>{text}</span> },
			{ title: "Year to Date (Evolution %)", dataIndex: "ytd_evolution", align: 'right', render: (text) => <span style={{background:'#a3c9a8', color:'#1e3a8a', fontWeight:700, borderRadius:6, padding:'2px 8px'}}>{text}</span> },
			{ title: "CA du mois de oct. 2025", dataIndex: "ca_oct_2025", align: 'right', render: (text) => <span style={{fontWeight:700, color:'#1e3a8a'}}>{text}</span> },
			{ title: "Evolution % du mois de oct. 2025", dataIndex: "evolution_oct_2025", align: 'right', render: (text) => <span style={{background:'#a3c9a8', color:'#1e3a8a', fontWeight:700, borderRadius:6, padding:'2px 8px'}}>{text}</span> },
		];

		const combinedData = [
			{
				key: 'non-vie',
				type: 'Non Vie',
				ca_25_11_2025: "3.385.336,00",
				ca_nov_2025: "86.210.582,00",
				ca_nov_2024: "99.944.034,00",
				taux_remplissage: "86,26 %",
				ytd_ca: "2.435.259.683,28",
				ytd_evolution: "10,21 %",
				ca_oct_2025: "2.349.049.101,28",
				evolution_oct_2025: "10,43 %",
			},
			{
				key: 'vie',
				type: 'Vie',
				ca_25_11_2025: "410.840.165,00",
				ca_nov_2025: "646.362.187,00",
				ca_nov_2024: "648.408.028,00",
				taux_remplissage: "99,68 %",
				ytd_ca: "8.022.691.418,23",
				ytd_evolution: "14,21 %",
				ca_oct_2025: "7.376.329.231,23",
				evolution_oct_2025: "11,47 %",
			},
			{
				key: 'total',
				type: 'Total',
				ca_25_11_2025: "414.225.501,00", // valeur mise à jour selon l'image
				ca_nov_2025: "732.572.769,00",
				ca_nov_2024: "748.352.062,00",
				taux_remplissage: "97,89 %",
				ytd_ca: "10.457.951.101,51",
				ytd_evolution: "13,25 %",
				ca_oct_2025: "9.725.378.332,51",
				evolution_oct_2025: "11,22 %",
			},
		];

		// Fonction utilitaire pour filtrer les données selon la sélection
		const getFilteredData = () => {
			if (!selectedCard) return combinedData;
			if (selectedCard === 'total') return combinedData;
			return combinedData.filter(row => row.key === selectedCard);
		};

		return (
				<div style={{ background: '#f8fafc', minHeight: '100vh', padding: 32 }}>
				{/* Header */}
				<div style={{ textAlign: 'center', marginBottom: 16 }}>
						<div style={{ fontSize: 28, fontWeight: 700, color: '#1677ff', marginBottom: 8 }}>Flash Info</div>
						<div style={{ fontSize: 18, color: '#64748b', marginBottom: 8 }}>Global Revenue Summary as of 25/11/2025</div>
						<div style={{ height: 2, background: 'linear-gradient(90deg, #1677ff 0%, #f472b6 100%)', margin: '0 auto 24px', width: 320 }} />
				</div>

				{/* ...existing code... */}
				{/* ...existing code... */}
			<div style={{ display: 'flex', alignItems: 'center', gap: 24, margin: '32px auto', maxWidth: 900, justifyContent: 'center' }}>
				<div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fee2e2', borderRadius: 8, padding: '8px 16px', boxShadow: '0 1px 4px #e5e7eb' }}>
					<span style={{ height: 16, width: 16, borderRadius: '50%', background: '#ef4444', border: '2px solid #fff', boxShadow: '0 1px 4px #e5e7eb', display: 'inline-block' }}></span>
					<span style={{ fontSize: 14, color: '#374151', fontWeight: 500 }}>Chiffre d’affaires en baisse</span>
				</div>
				<div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#ffedd5', borderRadius: 8, padding: '8px 16px', boxShadow: '0 1px 4px #e5e7eb' }}>
					<span style={{ height: 16, width: 16, borderRadius: '50%', background: '#fb923c', border: '2px solid #fff', boxShadow: '0 1px 4px #e5e7eb', display: 'inline-block' }}></span>
					<span style={{ fontSize: 14, color: '#374151', fontWeight: 500 }}>Croissance inférieure à 5 %</span>
				</div>
				<div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#d1fae5', borderRadius: 8, padding: '8px 16px', boxShadow: '0 1px 4px #e5e7eb' }}>
					<span style={{ height: 16, width: 16, borderRadius: '50%', background: '#22c55e', border: '2px solid #fff', boxShadow: '0 1px 4px #e5e7eb', display: 'inline-block' }}></span>
					<span style={{ fontSize: 14, color: '#374151', fontWeight: 500 }}>Croissance supérieure à 5 %</span>
				</div>
				<div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#bbf7d0', borderRadius: 8, padding: '8px 16px', boxShadow: '0 1px 4px #e5e7eb' }}>
					<span style={{ height: 16, width: 16, borderRadius: '50%', background: '#15803d', border: '2px solid #fff', boxShadow: '0 1px 4px #e5e7eb', display: 'inline-block' }}></span>
					<span style={{ fontSize: 14, color: '#374151', fontWeight: 500 }}>Croissance supérieure à 100 %</span>
				</div>
			</div>

						<div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginTop: 16 }}>
							{/* Non Vie Card */}
							<Card
								styles={{ body: { padding: 24, background: '#fff', cursor: 'pointer' }, header: { background: '#f1f5f9', borderRadius: '12px 12px 0 0', padding: 0 } }}
								style={{ borderRadius: 12, boxShadow: '0 2px 8px #e5e7eb', border: '1px solid #e5e7eb', minWidth: 260, maxWidth: 320, flex: 1 }}
								title={
									<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, width: '100%' }}>
										<span style={{ fontSize: 22, color: '#1677ff', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
											<span role="img" aria-label="shield">🛡️</span> Non Vie
										</span>
										<span style={{ fontSize: 14, color: '#64748b', fontWeight: 500, textAlign: 'center', width: '100%' }}>General Insurance</span>
									</div>
								}
								onClick={() => setSelectedCard(selectedCard === 'non-vie' ? null : 'non-vie')}
							>
					<div style={{ marginBottom: 16 }}>
						<div style={{ fontSize: 13, color: '#64748b', fontWeight: 500 }}>Revenue as of 20/11/2025</div>
						<div style={{ fontSize: 22, fontWeight: 700, color: '#0f172a' }}>3 477 623,00</div>
					</div>
					<div style={{ marginBottom: 16 }}>
						<div style={{ fontSize: 13, color: '#64748b', fontWeight: 500 }}>YTD Revenue</div>
						<div style={{ fontSize: 20, fontWeight: 700, color: '#0f172a' }}>2 419 567 016,15</div>
					</div>
					<div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
						<div style={{ fontSize: 13, color: '#64748b', fontWeight: 500 }}>YTD Growth</div>
						<div style={{ fontSize: 18, fontWeight: 700, color: '#059669' }}>10,16 %</div>
						<span style={{ color: '#059669', fontSize: 20 }}>📈</span>
					</div>
				</Card>

				{/* Vie Card */}
				<Card
					styles={{ body: { padding: 24, background: '#fff', cursor: 'pointer' }, header: { background: '#f1f5f9', borderRadius: '12px 12px 0 0', padding: 0 } }}
					style={{ borderRadius: 12, boxShadow: '0 2px 8px #e5e7eb', border: '1px solid #e5e7eb', minWidth: 260, maxWidth: 320, flex: 1 }}
					title={
						<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, width: '100%' }}>
							<span style={{ fontSize: 22, color: '#1677ff', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
								<span role="img" aria-label="heart">💙</span> Vie
							</span>
							<span style={{ fontSize: 14, color: '#64748b', fontWeight: 500, textAlign: 'center', width: '100%' }}>Life Insurance</span>
						</div>
					}
					onClick={() => setSelectedCard(selectedCard === 'vie' ? null : 'vie')}
				>
					<div style={{ marginBottom: 16 }}>
						<div style={{ fontSize: 13, color: '#64748b', fontWeight: 500 }}>Revenue as of 20/11/2025</div>
						<div style={{ fontSize: 22, fontWeight: 700, color: '#0f172a' }}>10 861,00</div>
					</div>
					<div style={{ marginBottom: 16 }}>
						<div style={{ fontSize: 13, color: '#64748b', fontWeight: 500 }}>YTD Revenue</div>
						<div style={{ fontSize: 20, fontWeight: 700, color: '#0f172a' }}>7 449 270 414,23</div>
					</div>
					<div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
						<div style={{ fontSize: 13, color: '#64748b', fontWeight: 500 }}>YTD Growth</div>
						<div style={{ fontSize: 18, fontWeight: 700, color: '#059669' }}>6,15 %</div>
						<span style={{ color: '#059669', fontSize: 20 }}>📈</span>
					</div>
				</Card>

				{/* Total Card */}
				<Card
					styles={{ body: { padding: 24, background: '#2563eb', cursor: 'pointer' }, header: { background: '#2563eb', borderRadius: '12px 12px 0 0', padding: 0 } }}
					style={{ borderRadius: 12, boxShadow: '0 2px 8px #e5e7eb', border: '1px solid #e5e7eb', minWidth: 260, maxWidth: 320, flex: 1 }}
					title={
						<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, width: '100%' }}>
							<span style={{ fontSize: 22, color: '#fff', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
								<span role="img" aria-label="doc">📄</span> Total
							</span>
							<span style={{ fontSize: 14, color: '#dbeafe', fontWeight: 500, textAlign: 'center', width: '100%' }}>Combined Revenue</span>
						</div>
					}
					onClick={() => setSelectedCard(selectedCard === 'total' ? null : 'total')}
				>
					<div style={{ marginBottom: 16 }}>
						<div style={{ fontSize: 13, color: '#dbeafe', fontWeight: 500 }}>Total Revenue as of 20/11/2025</div>
						<div style={{ fontSize: 22, fontWeight: 700, color: '#fff' }}>3 488 484,00</div>
					</div>
					<div style={{ marginBottom: 16 }}>
						<div style={{ fontSize: 13, color: '#dbeafe', fontWeight: 500 }}>Total YTD Revenue</div>
						<div style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>9 868 837 430,38</div>
					</div>
					<div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
						<div style={{ fontSize: 13, color: '#dbeafe', fontWeight: 500 }}>Total YTD Growth</div>
						<div style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>7,11 %</div>
						<span style={{ color: '#fff', fontSize: 20 }}>⬆️</span>
					</div>
				</Card>
			</div>
				{/* Tableau de détails uniquement sous les cards */}
				{selectedCard && (
					<div className="bg-white border border-zinc-200 rounded-xl shadow-sm p-2 mx-auto" style={{ margin: '32px auto', maxWidth: 1400 }}>
						<Table
							className="rounded-xl overflow-hidden text-lg w-full"
							columns={combinedColumns}
							dataSource={getFilteredData()}
							pagination={false}
							bordered
							title={() => selectedCard === 'non-vie' ? 'Détails Non Vie' : selectedCard === 'vie' ? 'Détails Vie' : 'Détails Total'}
							rowClassName={(record) => record.key === 'total' ? 'bg-blue-100 font-bold' : 'bg-blue-50'}
						/>
					</div>
				)}
			</div>
		);
}
