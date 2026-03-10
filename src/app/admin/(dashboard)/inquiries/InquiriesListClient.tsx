"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
    Mail,
    Phone,
    MessageSquare,
    Trash2,
    Check,
    Clock,
    GraduationCap,
    XCircle,
    X,
    Calendar,
    CreditCard,
    Loader2,
} from "lucide-react";
import DataTable from "@/components/admin/DataTable";
import DeleteConfirm from "@/components/admin/DeleteConfirm";
import { CourseInquiry } from "@/lib/services/inquiries.service";
import { EnrollmentRequest } from "@/lib/services/enrollment-requests.service";
import { UserRole, canPerformAction } from "@/lib/auth/auth";

interface Props {
    inquiries: CourseInquiry[];
    enrollmentRequests: EnrollmentRequest[];
    userRole: UserRole;
}

type TabType = "inquiries" | "enrollments";

interface EnrollModalState {
    isOpen: boolean;
    request: EnrollmentRequest | null;
    enrollmentPeriod: string;
    paymentStatus: "paid" | "unpaid" | "partial";
    isSubmitting: boolean;
}

const inquiryStatusColors: Record<string, string> = {
    pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    contacted: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    resolved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

const enrollmentStatusColors: Record<string, string> = {
    pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    contacted: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    enrolled: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    rejected: "bg-red-500/10 text-red-400 border-red-500/20",
};

export default function InquiriesListClient({
    inquiries,
    enrollmentRequests,
    userRole,
}: Props) {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<TabType>("inquiries");
    const [deleteTarget, setDeleteTarget] = useState<{
        id: string;
        name: string;
        type: TabType;
    } | null>(null);
    const [enrollModal, setEnrollModal] = useState<EnrollModalState>({
        isOpen: false,
        request: null,
        enrollmentPeriod: "",
        paymentStatus: "unpaid",
        isSubmitting: false,
    });

    const canEdit = canPerformAction(userRole, "edit");
    const canDelete = canPerformAction(userRole, "delete");

    const formatDate = (dateString: string) =>
        new Date(dateString).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });

    /* ------------------------------------------------------------------ */
    /*  Status change handlers                                             */
    /* ------------------------------------------------------------------ */
    const handleInquiryStatusChange = async (id: string, status: string) => {
        try {
            const res = await fetch(`/api/inquiries/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status }),
            });
            if (res.ok) router.refresh();
        } catch (err) {
            console.error("Error updating inquiry status:", err);
        }
    };

    const handleEnrollmentStatusChange = (
        id: string,
        status: string,
        request: EnrollmentRequest
    ) => {
        // Intercept "enrolled" status → open the enrollment modal
        if (status === "enrolled") {
            setEnrollModal({
                isOpen: true,
                request,
                enrollmentPeriod: "",
                paymentStatus: "unpaid",
                isSubmitting: false,
            });
            return;
        }

        // For other statuses, update directly
        updateEnrollmentStatus(id, status);
    };

    const updateEnrollmentStatus = async (id: string, status: string) => {
        try {
            const res = await fetch(`/api/enrollment-requests/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status }),
            });
            if (res.ok) router.refresh();
        } catch (err) {
            console.error("Error updating enrollment status:", err);
        }
    };

    /* ------------------------------------------------------------------ */
    /*  Enrollment approval handler (modal confirm)                        */
    /* ------------------------------------------------------------------ */
    const handleEnrollmentApproval = async () => {
        if (!enrollModal.request || !enrollModal.enrollmentPeriod) return;

        setEnrollModal((prev) => ({ ...prev, isSubmitting: true }));

        try {
            const res = await fetch(
                `/api/enrollment-requests/${enrollModal.request.id}`,
                {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        status: "enrolled",
                        enrollment_period: enrollModal.enrollmentPeriod,
                        payment_status: enrollModal.paymentStatus,
                    }),
                }
            );

            if (res.ok) {
                setEnrollModal({
                    isOpen: false,
                    request: null,
                    enrollmentPeriod: "",
                    paymentStatus: "unpaid",
                    isSubmitting: false,
                });
                router.refresh();
            } else {
                const data = await res.json();
                console.error("Enrollment error:", data.error);
                setEnrollModal((prev) => ({ ...prev, isSubmitting: false }));
            }
        } catch (err) {
            console.error("Error enrolling student:", err);
            setEnrollModal((prev) => ({ ...prev, isSubmitting: false }));
        }
    };

    /* ------------------------------------------------------------------ */
    /*  Delete handler                                                     */
    /* ------------------------------------------------------------------ */
    const handleDelete = async () => {
        if (!deleteTarget) return;
        const apiPath =
            deleteTarget.type === "inquiries"
                ? `/api/inquiries/${deleteTarget.id}`
                : `/api/enrollment-requests/${deleteTarget.id}`;

        try {
            const res = await fetch(apiPath, { method: "DELETE" });
            if (res.ok) router.refresh();
        } catch (err) {
            console.error("Error deleting record:", err);
        } finally {
            setDeleteTarget(null);
        }
    };

    /* ------------------------------------------------------------------ */
    /*  Inquiry columns                                                    */
    /* ------------------------------------------------------------------ */
    const inquiryColumns = [
        {
            key: "name",
            label: "Name",
            render: (row: CourseInquiry) => (
                <p className="font-medium text-white">{row.name}</p>
            ),
        },
        {
            key: "contact",
            label: "Contact",
            render: (row: CourseInquiry) => (
                <div className="text-sm">
                    <div className="flex items-center gap-1 text-slate-300">
                        <Mail className="w-3 h-3 text-slate-500" />
                        {row.email}
                    </div>
                    {row.phone && (
                        <div className="flex items-center gap-1 text-slate-400 mt-0.5">
                            <Phone className="w-3 h-3 text-slate-500" />
                            {row.phone}
                        </div>
                    )}
                </div>
            ),
        },
        {
            key: "message",
            label: "Message",
            render: (row: CourseInquiry) => (
                <p className="text-slate-400 text-sm max-w-xs truncate">
                    {row.message || "—"}
                </p>
            ),
        },
        {
            key: "status",
            label: "Status",
            render: (row: CourseInquiry) =>
                canEdit ? (
                    <select
                        value={row.status}
                        onChange={(e) =>
                            handleInquiryStatusChange(row.id, e.target.value)
                        }
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer ${inquiryStatusColors[row.status]}`}
                    >
                        <option value="pending">Pending</option>
                        <option value="contacted">Contacted</option>
                        <option value="resolved">Resolved</option>
                    </select>
                ) : (
                    <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${inquiryStatusColors[row.status]}`}
                    >
                        {row.status.charAt(0).toUpperCase() +
                            row.status.slice(1)}
                    </span>
                ),
        },
        {
            key: "created_at",
            label: "Received",
            render: (row: CourseInquiry) => (
                <span className="text-slate-500 text-xs">
                    {formatDate(row.created_at)}
                </span>
            ),
        },
    ];

    /* ------------------------------------------------------------------ */
    /*  Enrollment request columns                                         */
    /* ------------------------------------------------------------------ */
    const enrollmentColumns = [
        {
            key: "name",
            label: "Student",
            render: (row: EnrollmentRequest) => (
                <div>
                    <p className="font-medium text-white">{row.name}</p>
                    {row.guardian_name && (
                        <p className="text-xs text-slate-500 mt-0.5">
                            Guardian: {row.guardian_name}
                        </p>
                    )}
                </div>
            ),
        },
        {
            key: "contact",
            label: "Contact",
            render: (row: EnrollmentRequest) => (
                <div className="text-sm">
                    <div className="flex items-center gap-1 text-slate-300">
                        <Mail className="w-3 h-3 text-slate-500" />
                        {row.email}
                    </div>
                    <div className="flex items-center gap-1 text-slate-400 mt-0.5">
                        <Phone className="w-3 h-3 text-slate-500" />
                        {row.phone}
                    </div>
                </div>
            ),
        },
        {
            key: "details",
            label: "Details",
            render: (row: EnrollmentRequest) => (
                <div className="text-xs text-slate-400 space-y-0.5">
                    {row.class && <p>Class: {row.class}</p>}
                    {row.school && <p>School: {row.school}</p>}
                    {row.age && <p>Age: {row.age}</p>}
                </div>
            ),
        },
        {
            key: "course_title",
            label: "Courses",
            render: (row: EnrollmentRequest) => (
                <span className="text-emerald-400 text-sm font-medium">
                    {row.course_title || "—"}
                </span>
            ),
        },
        {
            key: "status",
            label: "Status",
            render: (row: EnrollmentRequest) =>
                canEdit ? (
                    <select
                        value={row.status}
                        onChange={(e) =>
                            handleEnrollmentStatusChange(
                                row.id,
                                e.target.value,
                                row
                            )
                        }
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer ${enrollmentStatusColors[row.status]}`}
                    >
                        <option value="pending">Pending</option>
                        <option value="contacted">Contacted</option>
                        <option value="enrolled">Enrolled</option>
                        <option value="rejected">Rejected</option>
                    </select>
                ) : (
                    <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${enrollmentStatusColors[row.status]}`}
                    >
                        {row.status.charAt(0).toUpperCase() +
                            row.status.slice(1)}
                    </span>
                ),
        },
        {
            key: "created_at",
            label: "Received",
            render: (row: EnrollmentRequest) => (
                <span className="text-slate-500 text-xs">
                    {formatDate(row.created_at)}
                </span>
            ),
        },
    ];

    /* ------------------------------------------------------------------ */
    /*  Action buttons                                                     */
    /* ------------------------------------------------------------------ */
    const inquiryActions = (row: CourseInquiry) => (
        <>
            <a
                href={`mailto:${row.email}`}
                className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-cyan-400 transition-colors"
                title="Send email"
            >
                <Mail className="w-4 h-4" />
            </a>
            {row.phone && (
                <a
                    href={`tel:${row.phone}`}
                    className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-green-400 transition-colors"
                    title="Call"
                >
                    <Phone className="w-4 h-4" />
                </a>
            )}
            {canDelete && (
                <button
                    onClick={() =>
                        setDeleteTarget({
                            id: row.id,
                            name: row.name,
                            type: "inquiries",
                        })
                    }
                    className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-red-400 transition-colors"
                    title="Delete"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            )}
        </>
    );

    const enrollmentActions = (row: EnrollmentRequest) => (
        <>
            <a
                href={`mailto:${row.email}`}
                className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-cyan-400 transition-colors"
                title="Send email"
            >
                <Mail className="w-4 h-4" />
            </a>
            <a
                href={`tel:${row.phone}`}
                className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-green-400 transition-colors"
                title="Call"
            >
                <Phone className="w-4 h-4" />
            </a>
            {canDelete && (
                <button
                    onClick={() =>
                        setDeleteTarget({
                            id: row.id,
                            name: row.name,
                            type: "enrollments",
                        })
                    }
                    className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-red-400 transition-colors"
                    title="Delete"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            )}
        </>
    );

    /* ------------------------------------------------------------------ */
    /*  Counts                                                             */
    /* ------------------------------------------------------------------ */
    const inquiryPending = inquiries.filter(
        (i) => i.status === "pending"
    ).length;
    const enrollmentPending = enrollmentRequests.filter(
        (e) => e.status === "pending"
    ).length;

    const tabs: {
        key: TabType;
        label: string;
        count: number;
        pending: number;
        icon: React.ReactNode;
        accentColor: string;
    }[] = [
            {
                key: "inquiries",
                label: "Inquiries",
                count: inquiries.length,
                pending: inquiryPending,
                icon: <MessageSquare className="w-4 h-4" />,
                accentColor: "text-cyan-400",
            },
            {
                key: "enrollments",
                label: "Enrollments",
                count: enrollmentRequests.length,
                pending: enrollmentPending,
                icon: <GraduationCap className="w-4 h-4" />,
                accentColor: "text-emerald-400",
            },
        ];

    const activeTabData = tabs.find((t) => t.key === activeTab)!;

    return (
        <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div
                        className={`p-2 rounded-lg ${activeTab === "inquiries" ? "bg-cyan-500/10" : "bg-emerald-500/10"}`}
                    >
                        {activeTab === "inquiries" ? (
                            <MessageSquare className="w-6 h-6 text-cyan-400" />
                        ) : (
                            <GraduationCap className="w-6 h-6 text-emerald-400" />
                        )}
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white">
                            Inquiries & Enrollments
                        </h1>
                        <p className="text-slate-400 mt-1">
                            {activeTabData.count}{" "}
                            {activeTabData.label.toLowerCase()}
                            {activeTabData.pending > 0 && (
                                <span className="text-yellow-400 ml-2">
                                    ({activeTabData.pending} pending)
                                </span>
                            )}
                        </p>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 mb-6 border-b border-slate-800">
                {tabs.map((tab) => (
                    <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-colors relative ${activeTab === tab.key
                                ? `${tab.accentColor}`
                                : "text-slate-500 hover:text-slate-300"
                            }`}
                    >
                        {tab.icon}
                        {tab.label}
                        <span
                            className={`ml-1 px-2 py-0.5 rounded-full text-xs ${activeTab === tab.key
                                    ? "bg-slate-700 text-white"
                                    : "bg-slate-800/50 text-slate-500"
                                }`}
                        >
                            {tab.count}
                        </span>
                        {tab.pending > 0 && (
                            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                        )}
                        {activeTab === tab.key && (
                            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-current rounded-full" />
                        )}
                    </button>
                ))}
            </div>

            {/* Status Summary Cards */}
            {activeTab === "inquiries" ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    <StatusCard
                        icon={<Clock className="w-4 h-4" />}
                        label="Pending"
                        count={
                            inquiries.filter((i) => i.status === "pending")
                                .length
                        }
                        color="yellow"
                    />
                    <StatusCard
                        icon={<Phone className="w-4 h-4" />}
                        label="Contacted"
                        count={
                            inquiries.filter((i) => i.status === "contacted")
                                .length
                        }
                        color="blue"
                    />
                    <StatusCard
                        icon={<Check className="w-4 h-4" />}
                        label="Resolved"
                        count={
                            inquiries.filter((i) => i.status === "resolved")
                                .length
                        }
                        color="emerald"
                    />
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
                    <StatusCard
                        icon={<Clock className="w-4 h-4" />}
                        label="Pending"
                        count={
                            enrollmentRequests.filter(
                                (e) => e.status === "pending"
                            ).length
                        }
                        color="yellow"
                    />
                    <StatusCard
                        icon={<Phone className="w-4 h-4" />}
                        label="Contacted"
                        count={
                            enrollmentRequests.filter(
                                (e) => e.status === "contacted"
                            ).length
                        }
                        color="blue"
                    />
                    <StatusCard
                        icon={<Check className="w-4 h-4" />}
                        label="Enrolled"
                        count={
                            enrollmentRequests.filter(
                                (e) => e.status === "enrolled"
                            ).length
                        }
                        color="emerald"
                    />
                    <StatusCard
                        icon={<XCircle className="w-4 h-4" />}
                        label="Rejected"
                        count={
                            enrollmentRequests.filter(
                                (e) => e.status === "rejected"
                            ).length
                        }
                        color="red"
                    />
                </div>
            )}

            {/* Data Table */}
            {activeTab === "inquiries" ? (
                <DataTable
                    data={inquiries}
                    columns={inquiryColumns}
                    actions={inquiryActions}
                    keyField="id"
                    emptyMessage="No inquiries yet"
                />
            ) : (
                <DataTable
                    data={enrollmentRequests}
                    columns={enrollmentColumns}
                    actions={enrollmentActions}
                    keyField="id"
                    emptyMessage="No enrollment requests yet"
                />
            )}

            {/* Enrollment Approval Modal */}
            {enrollModal.isOpen && enrollModal.request && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg mx-4 shadow-2xl">
                        {/* Modal Header */}
                        <div className="flex items-center justify-between p-6 border-b border-slate-800">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-emerald-500/10">
                                    <GraduationCap className="w-5 h-5 text-emerald-400" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-semibold text-white">
                                        Confirm Enrollment
                                    </h2>
                                    <p className="text-sm text-slate-400">
                                        {enrollModal.request.name}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() =>
                                    setEnrollModal((prev) => ({
                                        ...prev,
                                        isOpen: false,
                                    }))
                                }
                                className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                                aria-label="Close modal"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Student Summary */}
                        <div className="p-6 border-b border-slate-800">
                            <div className="grid grid-cols-2 gap-3 text-sm">
                                <div>
                                    <p className="text-slate-500 text-xs mb-0.5">
                                        Student
                                    </p>
                                    <p className="text-white font-medium">
                                        {enrollModal.request.name}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-slate-500 text-xs mb-0.5">
                                        Email
                                    </p>
                                    <p className="text-slate-300">
                                        {enrollModal.request.email}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-slate-500 text-xs mb-0.5">
                                        Phone
                                    </p>
                                    <p className="text-slate-300">
                                        {enrollModal.request.phone}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-slate-500 text-xs mb-0.5">
                                        Courses
                                    </p>
                                    <p className="text-emerald-400 font-medium">
                                        {enrollModal.request.course_title ||
                                            "—"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Enrollment Details Form */}
                        <div className="p-6 space-y-4">
                            {/* Enrollment Period */}
                            <div>
                                <label
                                    htmlFor="enrollment-period"
                                    className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2"
                                >
                                    <Calendar className="w-4 h-4 text-slate-500" />
                                    Enrollment Period
                                    <span className="text-red-400">*</span>
                                </label>
                                <input
                                    id="enrollment-period"
                                    type="text"
                                    placeholder="e.g. Jan 2026 – Jun 2026"
                                    value={enrollModal.enrollmentPeriod}
                                    onChange={(e) =>
                                        setEnrollModal((prev) => ({
                                            ...prev,
                                            enrollmentPeriod: e.target.value,
                                        }))
                                    }
                                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-colors"
                                />
                            </div>

                            {/* Payment Status */}
                            <div>
                                <label
                                    htmlFor="payment-status"
                                    className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2"
                                >
                                    <CreditCard className="w-4 h-4 text-slate-500" />
                                    Payment Status
                                    <span className="text-red-400">*</span>
                                </label>
                                <div className="grid grid-cols-3 gap-2">
                                    {(
                                        [
                                            {
                                                value: "paid",
                                                label: "Paid",
                                                color: "emerald",
                                            },
                                            {
                                                value: "partial",
                                                label: "Partial",
                                                color: "yellow",
                                            },
                                            {
                                                value: "unpaid",
                                                label: "Unpaid",
                                                color: "red",
                                            },
                                        ] as const
                                    ).map((option) => (
                                        <button
                                            key={option.value}
                                            type="button"
                                            onClick={() =>
                                                setEnrollModal((prev) => ({
                                                    ...prev,
                                                    paymentStatus:
                                                        option.value,
                                                }))
                                            }
                                            className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${enrollModal.paymentStatus ===
                                                    option.value
                                                    ? option.color ===
                                                        "emerald"
                                                        ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-400 ring-1 ring-emerald-500/30"
                                                        : option.color ===
                                                            "yellow"
                                                            ? "bg-yellow-500/20 border-yellow-500/40 text-yellow-400 ring-1 ring-yellow-500/30"
                                                            : "bg-red-500/20 border-red-500/40 text-red-400 ring-1 ring-red-500/30"
                                                    : "bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600"
                                                }`}
                                        >
                                            {option.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="flex items-center justify-end gap-3 p-6 border-t border-slate-800">
                            <button
                                onClick={() =>
                                    setEnrollModal((prev) => ({
                                        ...prev,
                                        isOpen: false,
                                    }))
                                }
                                className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                                disabled={enrollModal.isSubmitting}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleEnrollmentApproval}
                                disabled={
                                    !enrollModal.enrollmentPeriod ||
                                    enrollModal.isSubmitting
                                }
                                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                {enrollModal.isSubmitting ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Enrolling...
                                    </>
                                ) : (
                                    <>
                                        <Check className="w-4 h-4" />
                                        Confirm Enrollment
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation */}
            <DeleteConfirm
                isOpen={!!deleteTarget}
                title={`Delete ${deleteTarget?.type === "enrollments" ? "Enrollment Request" : "Inquiry"}`}
                message={`Are you sure you want to delete the record from "${deleteTarget?.name}"?`}
                onConfirm={handleDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Status Card component                                              */
/* ------------------------------------------------------------------ */
function StatusCard({
    icon,
    label,
    count,
    color,
}: {
    icon: React.ReactNode;
    label: string;
    count: number;
    color: string;
}) {
    return (
        <div
            className={`bg-${color}-500/5 border border-${color}-500/10 rounded-xl p-4`}
        >
            <div className={`flex items-center gap-2 text-${color}-400 mb-1`}>
                {icon}
                <span className="text-sm font-medium">{label}</span>
            </div>
            <p className="text-2xl font-bold text-white">{count}</p>
        </div>
    );
}
