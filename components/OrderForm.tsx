"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./OrderForm.module.css";

interface Props { onClose: () => void; }

type Zone = "gran_seville" | "banlic" | "other";
type Payment = "cash" | "gcash";

export default function OrderForm({ onClose }: Props) {
  const [qty, setQty] = useState(1);
  const [zone, setZone] = useState<Zone>("gran_seville");
  const [payment, setPayment] = useState<Payment>("cash");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");

  const total = qty <= 2 ? qty * 40 : Math.floor(qty / 3) * 100 + (qty % 3) * 40;

  useEffect(() => {
    const scrollY = window.scrollY;
    const bodyStyle = document.body.style;
    const previousPosition = bodyStyle.position;
    const previousTop = bodyStyle.top;
    const previousWidth = bodyStyle.width;
    const previousOverflow = bodyStyle.overflow;

    bodyStyle.position = "fixed";
    bodyStyle.top = `-${scrollY}px`;
    bodyStyle.width = "100%";
    bodyStyle.overflow = "hidden";
    window.dispatchEvent(new Event("order-modal-open"));

    return () => {
      window.dispatchEvent(new Event("order-modal-close"));
      bodyStyle.position = previousPosition;
      bodyStyle.top = previousTop;
      bodyStyle.width = previousWidth;
      bodyStyle.overflow = previousOverflow;
      window.scrollTo(0, scrollY);
    };
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: name, customer_phone: phone,
          customer_address: address, delivery_zone: zone,
          payment_method: payment,
          notes, items: [{ product_id: "olmetie", product_name: "Olmetie", quantity: qty, unit_price: 40, subtotal: total }],
          total,
        }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  // rendered on <body> so it sits above the fixed dock, order tag and chat button
  return createPortal(
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} data-lenis-prevent>
        <button className={styles.close} onClick={onClose} aria-label="Close">✕</button>

        {status === "success" ? (
          <div className={styles.success}>
            <div className={styles.successIcon}>🌱</div>
            <h3 className="display">Order received!</h3>
            <p>Thanks, {name}! We&apos;ll harvest your Olmetie and deliver it to you soon. We&apos;ll confirm via a call to {phone}.</p>
            <button className="pill dark" onClick={onClose}>Done</button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h3 className={`display ${styles.h3}`}>Your order</h3>
            <p className={styles.sub}>We&apos;ll confirm by call and deliver same-day within Gran Seville.</p>

            <div className={styles.field}>
              <label className="mono">Your Name *</label>
              <input required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Maria Santos" />
            </div>
            <div className={styles.field}>
              <label className="mono">Phone Number *</label>
              <input required value={phone} onChange={e => setPhone(e.target.value)} placeholder="09xx xxx xxxx" type="tel" />
            </div>
            <div className={styles.field}>
              <label className="mono">Delivery Address *</label>
              <input required value={address} onChange={e => setAddress(e.target.value)} placeholder="House no., street, Gran Seville" />
            </div>
            <div className={styles.field}>
              <label className="mono">Delivery Zone *</label>
              <select value={zone} onChange={e => setZone(e.target.value as Zone)}>
                <option value="gran_seville">Gran Seville Subdivision (FREE)</option>
                <option value="banlic">Banlic, Cabuyao (pickup or small fee)</option>
                <option value="other">Other — we&apos;ll arrange</option>
              </select>
            </div>

            <div className={styles.field}>
              <label className="mono">Payment Method *</label>
              <div className={styles.payToggle}>
                <button type="button"
                  className={`${styles.payBtn} ${payment === "cash" ? styles.payActive : ""}`}
                  onClick={() => setPayment("cash")}>
                  <span className={styles.payIcon}>💵</span> Cash on Delivery
                </button>
                <button type="button"
                  className={`${styles.payBtn} ${payment === "gcash" ? styles.payActive : ""}`}
                  onClick={() => setPayment("gcash")}>
                  <span className={styles.payIcon}>📱</span> GCash
                </button>
              </div>
            </div>

            <div className={styles.qty}>
              <label className="mono">Quantity (Olmetie heads)</label>
              <div className={styles.qtyRow}>
                <button type="button" onClick={() => setQty(q => Math.max(1, q-1))}>−</button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty(q => q+1)}>+</button>
              </div>
              <div className={styles.priceCalc}>
                Total: <strong>₱{total}</strong>
                {qty >= 3 && <span className={styles.saving}> · Bundle deal applied!</span>}
              </div>
            </div>

            <div className={styles.field}>
              <label className="mono">Notes (optional)</label>
              <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} placeholder="Any special instructions..." />
            </div>

            {status === "error" && <p className={styles.err}>Something went wrong. Please call us directly at 0976 092 0033.</p>}

            <div className={styles.footer}>
              <button type="submit" className="pill dark" disabled={status === "loading"}>
                {status === "loading" ? "Sending…" : `Confirm Order · ₱${total}`}
              </button>
              <span className={`hand ${styles.confirm}`}>we&apos;ll call to confirm</span>
            </div>
          </form>
        )}
      </div>
    </div>
  , document.body);
}
