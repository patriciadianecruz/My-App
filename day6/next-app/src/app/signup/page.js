"use client";
import { getNestHealth, registerWithNest } from "../lib/nest-api";
import { useEffect, useState } from "react";
import Link from "next/link";
// Legacy localStorage persistence is kept in lib/storage.js but is disabled here.
// import { getUsers, saveUsers } from "../lib/storage";

const emptyForm = { fullName: "", nickname: "", address: "", birthday: "", contactNumber: "", username: "", email: "", password: "" };

export default function SignupPage() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [backend, setBackend] = useState("checking");
  // const [today, setToday] = useState("");
  const [saving, setSaving] = useState(false);
  // const today = new Date().toISOString().slice(0, 10);

useEffect(() => {
    // Set the maximum birthday date after the component mounts
    const birthdayInput = document.getElementById("birthday");

    if (birthdayInput) {
        birthdayInput.max = new Intl.DateTimeFormat("en-CA", {
            timeZone: "Asia/Manila",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).format(new Date());
    }

    // Check NestJS connection
    const controller = new AbortController();
    
    getNestHealth(controller.signal)
        .then((result) => {
            setBackend(result.success ? "connected" : "offline");
        })
        .catch((reason) => {
            if (reason.name !== "AbortError") {
                setBackend("offline");
            }
        });

    return () => controller.abort();
}, []);

  function change(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      const result = await registerWithNest(form);
      // Previous localStorage flow (disabled; account records now persist through NestJS + Prisma):
      // const existingUsers = getUsers();
      // const result = await registerWithNest(form, existingUsers.map(({ username, email }) => ({ username, email })));
      // saveUsers([...existingUsers, { ...result.user, password: form.password }]);
      setForm(emptyForm);
      setSuccess(`Signup saved to Neon Postgres. Age: ${result.user.age}.`);
    } catch (reason) {
      setError(reason.message || "Unable to register this account.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-intro">
        {/* <Link className="brand" href="/signup"><span className="brand-mark">A</span><span>vasia</span></Link>
        <p className="eyebrow">information systems, inc.</p> */}
        
      </section>
      <section className="auth-panel">
        <div className="panel-heading">
        <p className="eyebrow">YOUR ACCOUNT</p>
        <h2>Sign up</h2>
        <p>Please Input your credentials here</p></div>

        {/* <div className={`backend-status ${backend}`}
         role="status">
         <span className="status-dot" />
         NestJS backend: {backend === "checking" ? "checking connection…" : 
         backend === "connected" ? "connected" : "offline"}
        </div> */}

        {error && <p className="form-message error-message" 
        role="alert">{error}</p>}
        {success && <p className="form-message success-message" 
        role="status">{success}</p>}
        
        <form className="form-grid" noValidate onSubmit={submit}>
          <div className="field">
            <label htmlFor="fullName">Full Name</label>
            <input 
                autoComplete="name" 
                id="fullName" 
                name="fullName" 
                onChange={change} 
                required value={form.fullName} 
                />
            </div>
          <div className="field">
            <label htmlFor="nickname">Nickname</label>
            <input 
                autoComplete="nickname"
                id="nickname" name="nickname"
                onChange={change} 
                required value={form.nickname} 
                />
            </div>
          <div className="field field-wide"><label htmlFor="address">Address</label>
          <input 
                autoComplete="street-address"
                id="address" 
                name="address" 
                onChange={change}
                required value={form.address} 
                />
          </div>
          <div className="field">
            <label htmlFor="birthday">Birthday</label>
            <input
                autoComplete="bday"
                id="birthday"
                name="birthday"
                onChange={change}
                required
                type="date"
                value={form.birthday}
            />
        </div>
          <div className="field">
            <label htmlFor="contactNumber">Contact No.</label>
            <input 
                autoComplete="tel" 
                id="contactNumber" 
                inputMode="numeric" 
                name="contactNumber" 
                onChange={change} 
                required 
                value={form.contactNumber} 
            />
          </div>
          <div className="field">
            <label htmlFor="username">Username</label>
            <input 
                autoComplete="username" 
                id="username" 
                name="username" 
                onChange={change} 
                required 
                value={form.username} 
            />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input 
                autoComplete="email" 
                id="email" 
                name="email" 
                onChange={change} 
                required 
                type="email" 
                value={form.email} 
            />
          </div>
          <div className="field field-wide">
            <label htmlFor="password">Password</label>
            <input 
                autoComplete="new-password" 
                id="password" 
                name="password" 
                onChange={change} 
                required 
                type="password" 
                value={form.password} 
            />
            <small>At least 8 characters with uppercase, lowercase, number, and special character.</small>
          </div>
          <button className="button button-primary field-wide" disabled={saving} type="submit">
            {saving ? "Checking signup…" : "Create account"}
          </button>
        </form>
        {/* <p className="prototype-note">Your account details are stored in Neon Postgres. Passwords are hashed by the NestJS backend before saving.</p> */}
        <p className="login-signup-link">Already have an account? <Link href="/login">Log in</Link></p>
      </section>
    </main>
  );
}
