'use client'

import useSWR from 'swr'
import Header from '@/app/(app)/Header'
import axios from '@/lib/axios'

const fetchRisks = url => axios.get(url).then(response => response.data)

const statusStyles = {
    open: 'bg-red-50 text-red-700 ring-red-600/20',
    monitoring: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    mitigating: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    closed: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
}

const scoreTone = score => {
    if (score >= 16) return 'text-red-700 bg-red-50'
    if (score >= 9) return 'text-amber-700 bg-amber-50'

    return 'text-emerald-700 bg-emerald-50'
}

const RisksPage = () => {
    const { data, error, isLoading } = useSWR('/api/risks?per_page=20', fetchRisks)
    const risks = data?.data || []

    const totals = risks.reduce(
        (summary, risk) => {
            summary.total += 1
            summary.open += risk.status === 'open' ? 1 : 0
            summary.mitigating += risk.status === 'mitigating' ? 1 : 0
            summary.high += risk.inherent_score >= 16 ? 1 : 0

            return summary
        },
        { total: 0, open: 0, mitigating: 0, high: 0 },
    )

    return (
        <>
            <Header title="Risk Register" />

            <div className="py-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
                            Risk workflow proof
                        </p>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
                            Risk Register
                        </h1>
                        <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-600">
                            Permission-protected risk records from the Laravel API,
                            including owners, categories, status, inherent scores,
                            and residual scores.
                        </p>
                    </div>

                    <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <SummaryCard label="Total risks" value={totals.total} />
                        <SummaryCard label="Open" value={totals.open} />
                        <SummaryCard label="Mitigating" value={totals.mitigating} />
                        <SummaryCard label="High inherent" value={totals.high} />
                    </div>

                    <div className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-gray-200">
                        <div className="border-b border-gray-200 px-6 py-4">
                            <h2 className="text-base font-semibold text-gray-900">
                                Active risk records
                            </h2>
                        </div>

                        {isLoading && (
                            <div className="p-6 text-sm text-gray-600">
                                Loading risk register...
                            </div>
                        )}

                        {error && (
                            <div className="p-6">
                                <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
                                    Risk register could not be loaded. Confirm the backend is
                                    running and the signed-in user has the view risks permission.
                                </div>
                            </div>
                        )}

                        {!isLoading && !error && risks.length === 0 && (
                            <div className="p-6 text-sm text-gray-600">
                                No risks have been created yet.
                            </div>
                        )}

                        {!isLoading && !error && risks.length > 0 && (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <TableHeader>Risk</TableHeader>
                                            <TableHeader>Owner</TableHeader>
                                            <TableHeader>Status</TableHeader>
                                            <TableHeader>Inherent</TableHeader>
                                            <TableHeader>Residual</TableHeader>
                                            <TableHeader>Reviewed</TableHeader>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 bg-white">
                                        {risks.map(risk => (
                                            <tr key={risk.id}>
                                                <td className="max-w-md px-6 py-4">
                                                    <div className="text-sm font-semibold text-gray-900">
                                                        {risk.title}
                                                    </div>
                                                    <div className="mt-1 text-xs text-gray-500">
                                                        {risk.category}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {risk.owner?.name || 'Unassigned'}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
                                                            statusStyles[risk.status] ||
                                                            'bg-gray-50 text-gray-700 ring-gray-600/20'
                                                        }`}>
                                                        {risk.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <ScoreBadge score={risk.inherent_score} />
                                                </td>
                                                <td className="px-6 py-4">
                                                    <ScoreBadge score={risk.residual_score} />
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {risk.reviewed_at || 'Pending'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

const SummaryCard = ({ label, value }) => (
    <div className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-gray-200">
        <div className="text-sm font-medium text-gray-500">{label}</div>
        <div className="mt-2 text-3xl font-bold text-gray-900">{value}</div>
    </div>
)

const TableHeader = ({ children }) => (
    <th
        scope="col"
        className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
        {children}
    </th>
)

const ScoreBadge = ({ score }) => {
    if (score === null || score === undefined) {
        return <span className="text-sm text-gray-400">Not scored</span>
    }

    return (
        <span
            className={`inline-flex min-w-10 items-center justify-center rounded-md px-2 py-1 text-sm font-semibold ${scoreTone(
                score,
            )}`}>
            {score}
        </span>
    )
}

export default RisksPage
