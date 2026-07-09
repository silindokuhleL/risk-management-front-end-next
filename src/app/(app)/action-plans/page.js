'use client'

import useSWR from 'swr'
import Header from '@/app/(app)/Header'
import axios from '@/lib/axios'

const fetchActionPlans = url => axios.get(url).then(response => response.data)

const priorityStyles = {
    low: 'bg-slate-50 text-slate-700 ring-slate-600/20',
    medium: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    high: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    critical: 'bg-red-50 text-red-700 ring-red-600/20',
}

const statusStyles = {
    open: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    in_progress: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    blocked: 'bg-red-50 text-red-700 ring-red-600/20',
    completed: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    cancelled: 'bg-gray-50 text-gray-700 ring-gray-600/20',
}

const readable = value => value?.replaceAll('_', ' ') || 'Not set'

const ActionPlansPage = () => {
    const { data, error, isLoading } = useSWR(
        '/api/action-plans?per_page=20',
        fetchActionPlans,
    )
    const actionPlans = data?.data || []

    const totals = actionPlans.reduce(
        (summary, actionPlan) => {
            summary.total += 1
            summary.open += actionPlan.status === 'open' ? 1 : 0
            summary.inProgress +=
                actionPlan.status === 'in_progress' ? 1 : 0
            summary.critical +=
                actionPlan.priority === 'critical' ? 1 : 0

            return summary
        },
        { total: 0, open: 0, inProgress: 0, critical: 0 },
    )

    return (
        <>
            <Header title="Action Plans" />

            <div className="py-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
                            Action workflow proof
                        </p>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
                            Action Plans
                        </h1>
                        <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-600">
                            Permission-protected action plans from the Laravel API,
                            linked to risks, controls, owners, priorities, statuses,
                            due dates, and completion dates.
                        </p>
                    </div>

                    <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <SummaryCard label="Total actions" value={totals.total} />
                        <SummaryCard label="Open" value={totals.open} />
                        <SummaryCard
                            label="In progress"
                            value={totals.inProgress}
                        />
                        <SummaryCard label="Critical" value={totals.critical} />
                    </div>

                    <div className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-gray-200">
                        <div className="border-b border-gray-200 px-6 py-4">
                            <h2 className="text-base font-semibold text-gray-900">
                                Active action plan records
                            </h2>
                        </div>

                        {isLoading && (
                            <div className="p-6 text-sm text-gray-600">
                                Loading action plans...
                            </div>
                        )}

                        {error && (
                            <div className="p-6">
                                <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
                                    Action plans could not be loaded. Confirm the
                                    backend is running and the signed-in user has the
                                    view action plans permission.
                                </div>
                            </div>
                        )}

                        {!isLoading && !error && actionPlans.length === 0 && (
                            <div className="p-6 text-sm text-gray-600">
                                No action plans have been created yet.
                            </div>
                        )}

                        {!isLoading && !error && actionPlans.length > 0 && (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <TableHeader>Action plan</TableHeader>
                                            <TableHeader>Risk</TableHeader>
                                            <TableHeader>Control</TableHeader>
                                            <TableHeader>Owner</TableHeader>
                                            <TableHeader>Priority</TableHeader>
                                            <TableHeader>Status</TableHeader>
                                            <TableHeader>Due</TableHeader>
                                            <TableHeader>Completed</TableHeader>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 bg-white">
                                        {actionPlans.map(actionPlan => (
                                            <tr key={actionPlan.id}>
                                                <td className="max-w-md px-6 py-4">
                                                    <div className="text-sm font-semibold text-gray-900">
                                                        {actionPlan.title}
                                                    </div>
                                                    <div className="mt-1 text-xs text-gray-500">
                                                        {actionPlan.description ||
                                                            'No description'}
                                                    </div>
                                                </td>
                                                <td className="max-w-sm px-6 py-4">
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {actionPlan.risk?.title ||
                                                            'Unlinked risk'}
                                                    </div>
                                                    <div className="mt-1 text-xs text-gray-500">
                                                        {actionPlan.risk?.category ||
                                                            'No category'}
                                                    </div>
                                                </td>
                                                <td className="max-w-sm px-6 py-4 text-sm text-gray-600">
                                                    {actionPlan.control?.title ||
                                                        'No linked control'}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {actionPlan.owner?.name || 'Unassigned'}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <Badge
                                                        value={actionPlan.priority}
                                                        styles={priorityStyles}
                                                    />
                                                </td>
                                                <td className="px-6 py-4">
                                                    <Badge
                                                        value={actionPlan.status}
                                                        styles={statusStyles}
                                                    />
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {actionPlan.due_at || 'No due date'}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {actionPlan.completed_at ||
                                                        'Not completed'}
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

export default ActionPlansPage
