'use client'

import useSWR from 'swr'
import Header from '@/app/(app)/Header'
import axios from '@/lib/axios'

const fetchControls = url => axios.get(url).then(response => response.data)

const statusStyles = {
    active: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    draft: 'bg-gray-50 text-gray-700 ring-gray-600/20',
    retired: 'bg-slate-100 text-slate-700 ring-slate-600/20',
    remediation_required: 'bg-red-50 text-red-700 ring-red-600/20',
}

const effectivenessStyles = {
    effective: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    partially_effective: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    ineffective: 'bg-red-50 text-red-700 ring-red-600/20',
    untested: 'bg-blue-50 text-blue-700 ring-blue-600/20',
}

const readable = value => value?.replaceAll('_', ' ') || 'Not set'

const ControlsPage = () => {
    const { data, error, isLoading } = useSWR(
        '/api/controls?per_page=20',
        fetchControls,
    )
    const controls = data?.data || []

    const totals = controls.reduce(
        (summary, control) => {
            summary.total += 1
            summary.active += control.status === 'active' ? 1 : 0
            summary.remediation +=
                control.status === 'remediation_required' ? 1 : 0
            summary.effective +=
                control.effectiveness === 'effective' ? 1 : 0

            return summary
        },
        { total: 0, active: 0, remediation: 0, effective: 0 },
    )

    return (
        <>
            <Header title="Controls" />

            <div className="py-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
                            Control workflow proof
                        </p>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
                            Controls
                        </h1>
                        <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-600">
                            Permission-protected control records from the Laravel API,
                            linked to risks with owners, control type, effectiveness,
                            status, due dates, and test dates.
                        </p>
                    </div>

                    <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <SummaryCard label="Total controls" value={totals.total} />
                        <SummaryCard label="Active" value={totals.active} />
                        <SummaryCard
                            label="Needs remediation"
                            value={totals.remediation}
                        />
                        <SummaryCard label="Effective" value={totals.effective} />
                    </div>

                    <div className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-gray-200">
                        <div className="border-b border-gray-200 px-6 py-4">
                            <h2 className="text-base font-semibold text-gray-900">
                                Active control records
                            </h2>
                        </div>

                        {isLoading && (
                            <div className="p-6 text-sm text-gray-600">
                                Loading control register...
                            </div>
                        )}

                        {error && (
                            <div className="p-6">
                                <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
                                    Control register could not be loaded. Confirm the
                                    backend is running and the signed-in user has the
                                    view controls permission.
                                </div>
                            </div>
                        )}

                        {!isLoading && !error && controls.length === 0 && (
                            <div className="p-6 text-sm text-gray-600">
                                No controls have been created yet.
                            </div>
                        )}

                        {!isLoading && !error && controls.length > 0 && (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <TableHeader>Control</TableHeader>
                                            <TableHeader>Risk</TableHeader>
                                            <TableHeader>Owner</TableHeader>
                                            <TableHeader>Type</TableHeader>
                                            <TableHeader>Effectiveness</TableHeader>
                                            <TableHeader>Status</TableHeader>
                                            <TableHeader>Due</TableHeader>
                                            <TableHeader>Tested</TableHeader>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 bg-white">
                                        {controls.map(control => (
                                            <tr key={control.id}>
                                                <td className="max-w-md px-6 py-4">
                                                    <div className="text-sm font-semibold text-gray-900">
                                                        {control.title}
                                                    </div>
                                                    <div className="mt-1 text-xs text-gray-500">
                                                        {control.description || 'No description'}
                                                    </div>
                                                </td>
                                                <td className="max-w-sm px-6 py-4">
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {control.risk?.title || 'Unlinked risk'}
                                                    </div>
                                                    <div className="mt-1 text-xs text-gray-500">
                                                        {control.risk?.category || 'No category'}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {control.owner?.name || 'Unassigned'}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {control.type}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <Badge
                                                        value={control.effectiveness}
                                                        styles={effectivenessStyles}
                                                    />
                                                </td>
                                                <td className="px-6 py-4">
                                                    <Badge
                                                        value={control.status}
                                                        styles={statusStyles}
                                                    />
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {control.due_at || 'No due date'}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {control.tested_at || 'Not tested'}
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

const Badge = ({ value, styles }) => (
    <span
        className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium capitalize ring-1 ring-inset ${
            styles[value] || 'bg-gray-50 text-gray-700 ring-gray-600/20'
        }`}>
        {readable(value)}
    </span>
)

export default ControlsPage
