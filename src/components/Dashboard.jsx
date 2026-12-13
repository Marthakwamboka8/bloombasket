import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase";
import Avatar, { AVATAR_COUNT } from "./Avatar";
import Profile from "./Profile";

const TABS = ["Profile", "My orders", "My flowers", "About", "Terms and conditions"];

const TERMS = [
  ["Orders", "An order is confirmed once payment is received. Prices are in Kenya shillings."],
  ["Delivery", "Delivery times are estimates. Please give a correct address and a phone number we can reach."],
  ["Refunds", "Report damaged flowers with a photo within 12 hours for a replacement or refund."],
  ["Your account", "Keep your password private. You are responsible for activity on your account."],
  ["Listings", "Only post flowers you can supply, with honest descriptions, prices and photos."],
  ["Privacy", "We use your details to manage your account and orders, and do not sell them."],
];

// rows for the signed-in user, refreshed live
const useLive = (table) => {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    const load = () => supabase.from(table).select("*").order("created_at", { ascending: false }).then(({ data }) => setRows(data || []));
    load();
    const channel = supabase.channel(`live-${table}`)
      .on("postgres_changes", { event: "*", schema: "public", table }, load).subscribe();
    return () => supabase.removeChannel(channel);
  }, [table]);
  return rows;
};

const List = ({ table, name, price, empty, total }) => {
  const rows = useLive(table);
  if (!rows.length) return <p>{empty}</p>;
  return (
    <div>
      <p><b>{rows.length}</b> in total, {total}: <b>KSh {rows.reduce((sum, r) => sum + Number(r[price] || 0), 0).toLocaleString()}</b></p>
      {rows.map((r) => (
        <div key={r.id} className="border-bottom py-2">
          <b>{r[name]}</b>: KSh {Number(r[price]).toLocaleString()}
          <small className="d-block text-muted">{new Date(r.created_at).toLocaleString()} {r.status || r.description}</small>
        </div>
      ))}
    </div>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [tab, setTab] = useState("Profile");
  const [picking, setPicking] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return navigate("/signin");
    const { data, error } = await supabase.from("profiles").select("*").eq("id", session.user.id).single();
    if (error) return setError(error.message);
    setProfile(data);
  }, [navigate]);

  useEffect(() => { load(); }, [load]);

  const choose = async (avatar) => {
    const { error } = await supabase.from("profiles").update({ avatar }).eq("id", profile.id);
    if (error) return setError(error.message);
    setPicking(false);
    load();
  };

  const logout = async () => { await supabase.auth.signOut(); navigate("/"); };

  if (!profile) return <p className="p-4">{error || "Loading..."}</p>;

  return (
    <div className="container py-4" style={{ maxWidth: 800 }}>
      <Avatar id={profile.avatar} size={96} />
      <h1 className="h3 mt-2">{profile.username}’s dashboard</h1>
      <button className="btn btn-link" onClick={() => setPicking(!picking)}>Change picture</button>
      {picking && (
        <div>
          {Array.from({ length: AVATAR_COUNT }, (_, i) => (
            <button key={i} className="btn p-1" onClick={() => choose(i)}><Avatar id={i} size={56} /></button>
          ))}
        </div>
      )}
      <p className="text-danger">{error}</p>
      <div className="list-group text-start">
        {TABS.map((t) => (
          <React.Fragment key={t}>
            <button className={`list-group-item list-group-item-action ${tab === t ? "list-group-item-danger fw-bold" : ""}`} onClick={() => setTab(tab === t ? "" : t)}>{t}</button>
            {tab === t && (
              <div className="list-group-item">
                {t === "Profile" && <Profile profile={profile} reload={load} />}
                {t === "My orders" && <List table="orders" name="product_name" price="amount" total="requested" empty="No orders yet." />}
                {t === "My flowers" && <List table="flowers" name="name" price="cost" total="listed value" empty="You have not posted any flowers yet." />}
                {t === "About" && (
                  <div>
                    <p>Bloom Basket was built by two developers who think sending flowers should be as easy as sending a message.</p>
                    <p><b>Mike Amos</b>, co-creator. Mike builds the features that keep the shop running smoothly.</p>
                    <p><b>Martha Onwonga</b>, co-creator. Martha shapes the shop and how it welcomes every visitor.</p>
                  </div>
                )}
                {t === "Terms and conditions" && TERMS.map(([title, text]) => <p key={title}><b>{title}.</b> {text}</p>)}
              </div>
            )}
          </React.Fragment>
        ))}
        <button className="list-group-item list-group-item-action text-danger" onClick={logout}>Log out</button>
      </div>
    </div>
  );
};

export default Dashboard;
