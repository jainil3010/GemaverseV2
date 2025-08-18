import React, { useMemo, useState } from "react";
import { toast } from "react-toastify";
import { apiFetch } from "@/lib/api";
import DatePicker from "react-datepicker";

type TournamentCreateFormProps = {
  onClose: () => void;
  onCreated?: (t: any) => void;
};

type Visibility = "Public" | "Private";

const GAMES = ["Valorant", "Counter-Strike 2", "League of Legends", "Dota 2", "Apex Legends"];
const FORMATS = ["Single Elimination", "Double Elimination", "Round Robin", "Swiss"];
const TEAM_SIZES = ["1v1", "3v3", "5v5"];
const BEST_OF = [1, 3, 5];

const TournamentCreateForm: React.FC<TournamentCreateFormProps> = ({ onClose, onCreated }) => {
  const [name, setName] = useState("");
  const [game, setGame] = useState("Valorant");
  const [format, setFormat] = useState("Single Elimination");
  const [teamSize, setTeamSize] = useState("5v5");
  const [region, setRegion] = useState("India");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [registrationOpen, setRegistrationOpen] = useState<Date | null>(null);
  const [registrationClose, setRegistrationClose] = useState<Date | null>(null);
  const [checkInMinsBefore, setCheckInMinsBefore] = useState<number>(30);
  const [maxTeams, setMaxTeams] = useState<number>(16);
  const [entryFeeTokens, setEntryFeeTokens] = useState<number>(0);
  const [prizePoolTokens, setPrizePoolTokens] = useState<number>(0);
  const [bestOf, setBestOf] = useState<number>(3);
  const [mapPool, setMapPool] = useState<string>("");
  const [rules, setRules] = useState<string>("");
  const [visibility, setVisibility] = useState<Visibility>("Public");
  const [invitesCsv, setInvitesCsv] = useState<string>("");
  const [streamUrl, setStreamUrl] = useState<string>("");
  const [discordUrl, setDiscordUrl] = useState<string>("");
  const [antiCheat, setAntiCheat] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState(false);

  const invites = useMemo(() => invitesCsv.split(",").map((v) => v.trim()).filter(Boolean), [invitesCsv]);

  const [step, setStep] = useState<number>(1);

  const threeDaysFromNow = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + 3);
    return d;
  }, []);

  const canGoNextFromStep1 = useMemo(() => {
    return Boolean(name && game && format && teamSize && region);
  }, [name, game, format, teamSize, region]);

  const canGoNextFromStep2 = useMemo(() => {
    if (!startDate || !registrationOpen || !registrationClose) return false;
    if (registrationOpen > registrationClose) return false;
    return true;
  }, [startDate, registrationOpen, registrationClose]);

  const handleSubmit = async () => {
    if (!name || !startDate || !registrationOpen || !registrationClose) {
      toast.error("Please fill required fields: Name, Dates");
      return;
    }
    if (registrationOpen > registrationClose) {
      toast.error("Registration close must be after open");
      return;
    }
    try {
      setSubmitting(true);
      const payload = {
        name,
        game,
        format,
        teamSize,
        region,
        startDate: startDate.toISOString(),
        registrationOpen: registrationOpen.toISOString(),
        registrationClose: registrationClose.toISOString(),
        checkInMinsBefore,
        maxTeams,
        entryFeeTokens,
        prizePoolTokens,
        matchSettings: { bestOf },
        mapPool: mapPool.split(",").map((m) => m.trim()).filter(Boolean),
        rules,
        visibility,
        invites,
        streamUrl,
        discordUrl,
        antiCheat,
      };
      const created = await apiFetch<any>("/tournament/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      toast.success("Tournament created");
      onCreated?.(created);
      onClose();
    } catch (e) {
      toast.error("Failed to create tournament");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="text-white w-[92%] md:w-[82%] mx-auto">
      <p className="text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl whitespace-nowrap tracking-[0.065em]">
        Create Tournament
      </p>
      <div className="flex justify-center">
        <p className="purpleDividerModal"></p>
      </div>
      <br />
      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-3 mb-4 text-sm text-gray-300">
        <span className={step === 1 ? "text-white" : ""}>1</span>
        <span>→</span>
        <span className={step === 2 ? "text-white" : ""}>2</span>
        <span>→</span>
        <span className={step === 3 ? "text-white" : ""}>3</span>
      </div>

      {/* Steps */}
      {step === 1 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="BEACON: North Ladder" className="bg-transparent border-0 placeholder-[#4E4E4E] border-b-2 pb-2 w-[60%]" />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Game</label>
            <select value={game} onChange={(e) => setGame(e.target.value)} className="bg-black border-0 border-b-2 pb-2 w-[60%]">
              {GAMES.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Format</label>
            <select value={format} onChange={(e) => setFormat(e.target.value)} className="bg-black border-0 border-b-2 pb-2 w-[60%]">
              {FORMATS.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Team Size</label>
            <select value={teamSize} onChange={(e) => setTeamSize(e.target.value)} className="bg-black border-0 border-b-2 pb-2 w-[60%]">
              {TEAM_SIZES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Region</label>
            <input value={region} onChange={(e) => setRegion(e.target.value)} placeholder="India" className="bg-transparent border-0 placeholder-[#4E4E4E] border-b-2 pb-2 w-[60%]" />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Start Date</label>
            <DatePicker
              selected={startDate}
              onChange={(date: Date | null) => setStartDate(date)}
              minDate={threeDaysFromNow}
              placeholderText="DD/MM/YYYY"
              dateFormat="dd/MM/yyyy"
              className="bg-transparent border-0 border-b-2 pb-2 w-[60%]"
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Reg. Opens</label>
            <DatePicker
              selected={registrationOpen}
              onChange={(date: Date | null) => setRegistrationOpen(date)}
              minDate={threeDaysFromNow}
              placeholderText="DD/MM/YYYY"
              dateFormat="dd/MM/yyyy"
              className="bg-transparent border-0 border-b-2 pb-2 w-[60%]"
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Reg. Closes</label>
            <DatePicker
              selected={registrationClose}
              onChange={(date: Date | null) => setRegistrationClose(date)}
              minDate={registrationOpen && registrationOpen > threeDaysFromNow ? registrationOpen : threeDaysFromNow}
              placeholderText="DD/MM/YYYY"
              dateFormat="dd/MM/yyyy"
              className="bg-transparent border-0 border-b-2 pb-2 w-[60%]"
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Check-in (mins)</label>
            <input type="number" min={0} value={checkInMinsBefore} onChange={(e) => setCheckInMinsBefore(parseInt(e.target.value || "0", 10))} className="bg-transparent border-0 border-b-2 pb-2 w-[60%]" />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Max Teams</label>
            <input type="number" min={2} value={maxTeams} onChange={(e) => setMaxTeams(parseInt(e.target.value || "2", 10))} className="bg-transparent border-0 border-b-2 pb-2 w-[60%]" />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Entry Fee (tokens)</label>
            <input type="number" min={0} value={entryFeeTokens} onChange={(e) => setEntryFeeTokens(parseInt(e.target.value || "0", 10))} className="bg-transparent border-0 border-b-2 pb-2 w-[60%]" />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Prize Pool (tokens)</label>
            <input type="number" min={0} value={prizePoolTokens} onChange={(e) => setPrizePoolTokens(parseInt(e.target.value || "0", 10))} className="bg-transparent border-0 border-b-2 pb-2 w-[60%]" />
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Best Of</label>
            <select value={bestOf} onChange={(e) => setBestOf(parseInt(e.target.value, 10))} className="bg-black border-0 border-b-2 pb-2 w-[60%]">
              {BEST_OF.map((b) => (
                <option key={b} value={b}>BO{b}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Visibility</label>
            <select value={visibility} onChange={(e) => setVisibility(e.target.value as Visibility)} className="bg-black border-0 border-b-2 pb-2 w-[60%]">
              <option value="Public">Public</option>
              <option value="Private">Private</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="text-lg tracking-[0.17em]">Map Pool (comma separated)</label>
            <input value={mapPool} onChange={(e) => setMapPool(e.target.value)} placeholder="Ascent, Bind, Haven" className="bg-transparent border rounded border-gray-700 w-full p-2 mt-1" />
          </div>
          <div className="md:col-span-2">
            <label className="text-lg tracking-[0.17em]">Rules</label>
            <textarea value={rules} onChange={(e) => setRules(e.target.value)} rows={3} placeholder="Write the rules here..." className="bg-transparent border rounded border-gray-700 w-full p-2 mt-1"></textarea>
          </div>
          <div className="md:col-span-2">
            <label className="text-lg tracking-[0.17em]">Invite Emails/UserIds (comma separated)</label>
            <input value={invitesCsv} onChange={(e) => setInvitesCsv(e.target.value)} placeholder="user1@example.com, user2@example.com" className="bg-transparent border rounded border-gray-700 w-full p-2 mt-1" />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Stream URL</label>
            <input value={streamUrl} onChange={(e) => setStreamUrl(e.target.value)} placeholder="https://twitch.tv/..." className="bg-transparent border-0 placeholder-[#4E4E4E] border-b-2 pb-2 w-[60%]" />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-lg tracking-[0.17em]">Discord URL</label>
            <input value={discordUrl} onChange={(e) => setDiscordUrl(e.target.value)} placeholder="https://discord.gg/..." className="bg-transparent border-0 placeholder-[#4E4E4E] border-b-2 pb-2 w-[60%]" />
          </div>
          <div className="flex items-center justify-between md:col-span-2">
            <label className="text-lg tracking-[0.17em]">Require Anti-Cheat</label>
            <input type="checkbox" checked={antiCheat} onChange={(e) => setAntiCheat(e.target.checked)} className="w-5 h-5" />
          </div>
        </div>
      )}

      <br />
      <div className="flex justify-center gap-4">
        <button onClick={onClose} className="dashBoardHeroBtn text-white h-10">
          Cancel
        </button>
        {step > 1 && (
          <button onClick={() => setStep(step - 1)} className="dashBoardHeroBtn text-white h-10">
            Back
          </button>
        )}
        {step < 3 && (
          <button onClick={() => {
            if (step === 1 && !canGoNextFromStep1) {
              toast.error("Please complete all required fields");
              return;
            }
            if (step === 2 && !canGoNextFromStep2) {
              toast.error("Please choose valid dates (close after open)");
              return;
            }
            setStep(step + 1);
          }} className="dashBoardHeroBtn text-white h-10">
            Next
          </button>
        )}
        {step === 3 && (
          <button onClick={handleSubmit} disabled={submitting} className="dashBoardHeroBtn text-white h-10">
            {submitting ? "Creating..." : "Create"}
          </button>
        )}
      </div>
      <br />
    </div>
  );
};

export default TournamentCreateForm;

