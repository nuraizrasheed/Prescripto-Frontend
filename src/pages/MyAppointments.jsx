import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
const MyAppointments = () => {
  const { backendUrl, token, getDoctorsData } = useContext(AppContext);
  const [appointments, setAppointments] = useState([]);
  // PAYMENT MODAL STATES
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [processingPayment, setProcessingPayment] = useState(false);
  // ---------------- GET APPOINTMENTS ----------------
  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/user/appointments", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (data.success) {
        setAppointments(data.appointments.reverse());
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };
  // ---------------- FORMAT DATE ----------------
  const formatDate = (slotDate) => {
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const [day, month, year] = slotDate.split("_");
    return `${day} ${months[month - 1]} ${year}`;
  };
  // ---------------- CANCEL APPOINTMENT ----------------
  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/cancel-appointment",
        { appointmentId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      if (data.success) {
        toast.success("Appointment Cancelled");
        getUserAppointments();
        getDoctorsData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };
  // ---------------- OPEN PAYMENT MODAL ----------------
  const openPaymentModal = (appointment) => {
    setSelectedAppointment(appointment);
    setShowPaymentModal(true);
  };
  // ---------------- CLOSE PAYMENT MODAL ----------------
  const closePaymentModal = () => {
    setShowPaymentModal(false);
    setSelectedAppointment(null);
  };
  // ---------------- MOCK PAYMENT ----------------
  const payAppointment = async () => {
    try {
      setProcessingPayment(true);

      const { data } = await axios.post(
        backendUrl + "/api/user/mock-payment",
        {
          appointmentId: selectedAppointment._id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (data.success) {
        toast.success("Payment Successful");

        // UPDATE LOCAL STATE INSTANTLY
        setAppointments((prev) =>
          prev.map((item) =>
            item._id === selectedAppointment._id
              ? { ...item, paymentStatus: "paid" }
              : item,
          ),
        );

        closePaymentModal();
      } else {
        toast.error(data.message);
      }

      setProcessingPayment(false);
    } catch (error) {
      console.log(error);
      toast.error(error.message);
      setProcessingPayment(false);
    }
  };
  useEffect(() => {
    if (!token) return;

    // first fetch
    getUserAppointments();

    // auto refresh every 5 sec
    const interval = setInterval(() => {
      getUserAppointments();
    }, 5000);

    return () => clearInterval(interval);
  }, [token]);
  return (
    <div>
      <p className="pb-3 mt-12 font-medium text-zinc-700 border-b text-lg">
        My Appointments
      </p>
      {/* APPOINTMENTS LIST */}
      <div>
        {appointments.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-4 border-b"
          >
            {/* IMAGE */}
            <div>
              <img
                className="w-32 bg-indigo-50 rounded-lg"
                src={item.docData?.image}
                alt=""
              />
            </div>
            {/* DETAILS */}
            <div className="flex-1 text-sm text-zinc-600">
              <p className="text-neutral-800 font-semibold text-base">
                {item.docData?.name}
              </p>
              <p>{item.docData?.speciality}</p>
              <p className="text-zinc-700 font-medium mt-1">Address:</p>
              <p className="text-xs">{item.docData?.address?.line1}</p>
              <p className="text-xs">{item.docData?.address?.line2}</p>
              <p className="text-xs mt-2">
                <span className="font-medium">Date & Time:</span>{" "}
                {formatDate(item.slotDate)} | {item.slotTime}
              </p>
              <p className="mt-2 font-semibold text-primary">
                Fee: ${item.amount}
              </p>
            </div>
            {/* BUTTONS */}
            <div className="flex flex-col gap-2 justify-end">
              {/* CANCELLED */}
              {item.cancelled ? (
                <button className="sm:min-w-48 py-2 border border-red-500 text-red-500 rounded bg-red-50">
                  Appointment Cancelled
                </button>
              ) : item.isCompleted ? (
                /* COMPLETED */

                <button className="sm:min-w-48 py-2 border border-blue-500 text-blue-600 rounded bg-blue-50">
                  Appointment Completed
                </button>
              ) : item.paymentStatus === "paid" ? (
                /* PAID */
                <button className="sm:min-w-48 py-2 border border-green-500 text-green-600 rounded bg-green-50">
                  Payment Completed
                </button>
              ) : (
                <>
                  {/* PAY BUTTON */}
                  <button
                    onClick={() => openPaymentModal(item)}
                    className="cursor-pointer text-sm text-center sm:min-w-48 py-2 rounded bg-primary text-white hover:opacity-90 transition-all duration-300"
                  >
                    Pay Online
                  </button>

                  {/* CANCEL BUTTON */}
                  <button
                    onClick={() => cancelAppointment(item._id)}
                    className="cursor-pointer text-sm text-center sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300"
                  >
                    Cancel Appointment
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
      {/* PAYMENT MODAL */}
      {showPaymentModal && selectedAppointment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl animate-fadeIn">
            {/* HEADER */}
            <div className="flex items-center justify-between border-b pb-3">
              <h2 className="text-xl font-semibold text-gray-800">
                Complete Payment
              </h2>
              <button
                onClick={closePaymentModal}
                className="text-gray-500 hover:text-black text-xl"
              >
                ×
              </button>
            </div>
            {/* DOCTOR INFO */}
            <div className="flex gap-4 mt-5">
              <img
                className="w-20 h-20 rounded-lg object-cover bg-indigo-50"
                src={selectedAppointment.docData?.image}
                alt=""
              />
              <div>
                <p className="font-semibold text-lg">
                  {selectedAppointment.docData?.name}
                </p>
                <p className="text-sm text-gray-500">
                  {selectedAppointment.docData?.speciality}
                </p>
                <p className="text-sm mt-2">
                  {formatDate(selectedAppointment.slotDate)}
                </p>
                <p className="text-sm">{selectedAppointment.slotTime}</p>
              </div>
            </div>
            {/* PAYMENT METHODS */}
            <div className="mt-6">
              <p className="font-medium text-gray-700 mb-3">Payment Method</p>
              <div className="space-y-3">
                <div className="border rounded-lg p-3 flex items-center justify-between cursor-pointer hover:border-primary transition-all">
                  <div>
                    <p className="font-medium">Credit / Debit Card</p>
                    <p className="text-xs text-gray-500">Visa, Mastercard</p>
                  </div>
                  <input type="radio" checked readOnly />
                </div>
                <div className="border rounded-lg p-3 flex items-center justify-between opacity-50">
                  <div>
                    <p className="font-medium">JazzCash</p>
                    <p className="text-xs text-gray-500">Coming Soon</p>
                  </div>
                </div>
                <div className="border rounded-lg p-3 flex items-center justify-between opacity-50">
                  <div>
                    <p className="font-medium">Easypaisa</p>
                    <p className="text-xs text-gray-500">Coming Soon</p>
                  </div>
                </div>
              </div>
            </div>
            {/* SUMMARY */}
            <div className="mt-6 border-t pt-4">
              <div className="flex justify-between text-sm mb-2">
                <p>Consultation Fee</p>
                <p>${selectedAppointment.amount}</p>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <p>Platform Fee</p>
                <p>$0</p>
              </div>
              <div className="flex justify-between font-semibold text-lg mt-3">
                <p>Total</p>
                <p>${selectedAppointment.amount}</p>
              </div>
            </div>
            {/* PAY BUTTON */}
            <button
              onClick={payAppointment}
              disabled={processingPayment}
              className="w-full mt-6 bg-primary text-white py-3 rounded-lg hover:opacity-90 transition-all"
            >
              {processingPayment
                ? "Processing Payment..."
                : `Pay $${selectedAppointment.amount}`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default MyAppointments;
