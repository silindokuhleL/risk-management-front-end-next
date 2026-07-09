'use client'

import useSWR from 'swr'
import Header from '@/app/(app)/Header'
import axios from '@/lib/axios'

const fetchSummary = url => axios.get(url).then(response => response.data)

const Dashboard = () => {
    const { data, error, isLoading } = useSWR(
        '/api/dashboard/summary',
        fetchSummary,
    )
    const summary = data?.data

    return (
        <>
            <Header title="Dashboard" />

            <div className="py-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
                            GRC workflow proof
                        </p>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
                            Risk Management Overview
                        </h1>
                        <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-600">
                            Permission-protected summary from the Laravel API,
                            combining risks, controls, and action plans into one
                            dashboard view.
                        </p>
                    </div>

                    {isLoading && (
                        <div className="rounded-lg bg-white p-6 text-sm text-gray-600 shadow-sm ring-1 ring-gray-200">
                            Loading dashboard summary...
                        </div>
                    )}

                    {error && (
                        <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
                            Dashboard summary could not be loaded. Confirm the backend
                            is running and the signed-in user has the view dashboard
                            permission.
                        </div>
                    )}

                    {!isLoading && !error && summary && (
                        <div className="space-y-8">
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                <SummaryCard
                                    label="Total risks"
                                    value={summary.risks.total}
                                    detail={`${summary.risks.high_inherent} high inherent`}
                                />
                                <SummaryCard
                                    label="Total controls"
                                    value={summary.controls.total}
                                    detail={`${summary.controls.remediation_required} need remediation`}
                                />
                                <SummaryCard
                                    label="Total actions"
                                    value={summary.action_plans.total}
                                    detail={`${summary.action_plans.critical} critical`}
                                />
                                <SummaryCard
                                    label="Open work"
                                    value={
                                        summary.risks.open +
                                        summary.action_plans.open +
                                        summary.action_plans.blocked
                                    }
                                    detail="Risks, open actions, and blocked actions"
                                />
                            </div>

                            <div className="grid gap-6 lg:grid-cols-3">
                                <WorkflowPanel title="Risks">
                                    <MetricRow label="Open" value={summary.risks.open} />
                                    <MetricRow
                                        label="Mitigating"
                                        value={summary.risks.mitigating}
                                    />
                                    <MetricRow
                                        label="Monitoring"
                                        value={summary.risks.monitoring}
                                    />
                                    <MetricRow
                                        label="High inherent"
                                        value={summary.risks.high_inherent}
                                    />
                                </WorkflowPanel>

                                <WorkflowPanel title="Controls">
                                    <MetricRow
                                        label="Active"
                                        value={summary.controls.active}
                                    />
                                    <MetricRow
                                        label="Needs remediation"
                                        value={summary.controls.remediation_required}
                                    />
                                    <MetricRow
                                        label="Effective"
                                        value={summary.controls.effective}
                                    />
                                    <MetricRow
                                        label="Untested"
                                        value={summary.controls.untested}
                                    />
                                </WorkflowPanel>

                                <WorkflowPanel title="Action Plans">
                                    <MetricRow
                                        label="Open"
                                        value={summary.action_plans.open}
                                    />
                                    <MetricRow
                                        label="In progress"
                                        value={summary.action_plans.in_progress}
                                    />
                                    <MetricRow
                                        label="Blocked"
                                        value={summary.action_plans.blocked}
                                    />
                                    <MetricRow
                                        label="Critical"
                                        value={summary.action_plans.critical}
                                    />
                                </WorkflowPanel>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

const SummaryCard = ({ label, value, detail }) => (
    <div className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-gray-200">
        <div className="text-sm font-medium text-gray-500">{label}</div>
        <div className="mt-2 text-3xl font-bold text-gray-900">{value}</div>
        <div className="mt-2 text-xs text-gray-500">{detail}</div>
    </div>
)

const WorkflowPanel = ({ title, children }) => (
    <div className="rounded-lg bg-white shadow-sm ring-1 ring-gray-200">
        <div className="border-b border-gray-200 px-5 py-4">
            <h2 className="text-base font-semibold text-gray-900">{title}</h2>
        </div>
        <div className="divide-y divide-gray-100">{children}</div>
    </div>
)

const MetricRow = ({ label, value }) => (
    <div className="flex items-center justify-between px-5 py-4">
        <span className="text-sm text-gray-600">{label}</span>
        <span className="rounded-md bg-gray-50 px-2.5 py-1 text-sm font-semibold text-gray-900 ring-1 ring-gray-200">
            {value}
        </span>
    </div>
)

export default Dashboard
