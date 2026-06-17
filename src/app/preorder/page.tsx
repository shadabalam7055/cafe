"use client";

import { useState } from "react";
import { Calendar, Clock, User, Phone, Mail, Award, Plus, Trash2, CheckCircle2 } from "lucide-react";
import { allMenuItems } from "@/data/menu";

interface OrderRow {
  rowId: number;
  itemName: string;
  price: number;
  quantity: number;
}

export default function PreOrder() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    person: "",
    date: "",
    time: "",
    amPm: "PM",
    celebration: "",
  });

  const [orderRows, setOrderRows] = useState<OrderRow[]>([
    { rowId: 0, itemName: "", price: 0, quantity: 1 }
  ]);

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle standard input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Add a new blank row
  const addRow = () => {
    const nextId = orderRows.length > 0 ? Math.max(...orderRows.map((r) => r.rowId)) + 1 : 0;
    setOrderRows((prev) => [...prev, { rowId: nextId, itemName: "", price: 0, quantity: 1 }]);
  };

  // Remove a row
  const removeRow = (rowId: number) => {
    // Keep at least one row
    if (orderRows.length === 1) {
      setOrderRows([{ rowId: 0, itemName: "", price: 0, quantity: 1 }]);
      return;
    }
    setOrderRows((prev) => prev.filter((row) => row.rowId !== rowId));
  };

  // Handle menu item selection change
  const handleItemChange = (rowId: number, selectedName: string) => {
    const matchedItem = allMenuItems.find((item) => item.name === selectedName);
    const price = matchedItem ? matchedItem.price : 0;

    setOrderRows((prev) =>
      prev.map((row) =>
        row.rowId === rowId ? { ...row, itemName: selectedName, price } : row
      )
    );
  };

  // Handle quantity change
  const handleQuantityChange = (rowId: number, qty: number) => {
    setOrderRows((prev) =>
      prev.map((row) => (row.rowId === rowId ? { ...row, quantity: qty } : row))
    );
  };

  // Calculate row total
  const getRowAmount = (row: OrderRow) => row.price * row.quantity;

  // Calculate Grand Total
  const getGrandTotal = () => {
    return orderRows.reduce((acc, row) => acc + getRowAmount(row), 0);
  };

  // Handle Form Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="relative z-10 w-full bg-transparent">
      {/* Banner Header */}
      <section
        className="relative min-h-[40vh] pt-16 pb-12 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `url('https://hungerlandcafe.com/images/bg_4.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-espresso-cream/88 dark:bg-black/88 backdrop-blur-[1px]" />
        <div className="relative z-10 text-center flex flex-col gap-2">
          <span className="text-gold tracking-widest uppercase text-xs font-bold">
            Reserve & Skip Lines
          </span>
          <h1 className="font-playfair text-4xl sm:text-5xl font-bold tracking-wider text-espresso-charcoal">
            Pre-Order
          </h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mt-2" />
        </div>
      </section>

      {/* Booking Form section */}
      <section className="py-20 bg-transparent">
        <div className="container mx-auto px-6 max-w-4xl">
          {isSubmitted ? (
            /* Success State */
            <div className="glass-card p-12 rounded-3xl border border-gold/30 text-center flex flex-col items-center gap-6 shadow-xl max-w-2xl mx-auto bg-espresso-card">
              <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold shadow-lg shadow-gold/10">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="font-playfair text-3xl font-bold text-espresso-charcoal tracking-wide">
                Booking Placed!
              </h2>
              <p className="text-espresso-charcoal/80 max-w-md">
                Thank you for your pre-order, <strong className="text-gold">{formData.name}</strong>. Your arrival time is scheduled for{" "}
                <strong className="text-gold">
                  {formData.date} at {formData.time} {formData.amPm}
                </strong>
                .
              </p>
              <div className="border-t border-gold/10 pt-6 w-full text-espresso-charcoal/60 text-sm flex flex-col gap-2">
                <p className="text-gold font-bold text-xs uppercase tracking-wider">
                  *Important Actions Required*
                </p>
                <p>*Please call us after placing your order to confirm: <a href="tel:+918209008626" className="text-gold underline font-bold">+91-8209008626</a>*</p>
                <p>*For celebrations or special events, please call us 30 minutes before you reach the cafe.*</p>
              </div>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setOrderRows([{ rowId: 0, itemName: "", price: 0, quantity: 1 }]);
                }}
                className="px-8 py-3.5 bg-gold text-white font-bold rounded-full hover:bg-transparent hover:text-gold border border-gold transition-all duration-300 uppercase text-xs tracking-wider mt-4"
              >
                Book Another Pre-Order
              </button>
            </div>
          ) : (
            /* Reservation Form */
            <div className="glass-panel p-8 md:p-12 rounded-3xl border border-gold/15 shadow-2xl relative bg-espresso-card/75">
              <div className="absolute -inset-1 bg-gradient-to-r from-gold/5 to-amber-600/5 rounded-3xl blur-xl opacity-20 pointer-events-none" />

              <div className="text-center mb-10 flex flex-col items-center gap-2">
                <span className="text-gold font-bold tracking-widest uppercase text-xs">
                  Book a Table / Order
                </span>
                <h2 className="font-playfair text-2xl sm:text-3xl font-bold tracking-wide text-espresso-charcoal">
                  Reservation Form
                </h2>
                <p className="text-espresso-charcoal/60 text-sm max-w-md mt-1 font-medium">
                  Got the munchies? Pre-order your food, skip the waiting lines, and get it served fresh when you arrive!
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Details Row 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-espresso-charcoal/70 flex items-center gap-1.5">
                      <User className="w-4 h-4 text-gold" /> Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-5 py-3 rounded-full border border-gold/45 bg-espresso-white text-espresso-charcoal placeholder:text-espresso-charcoal/50 focus:outline-none focus:border-gold transition-colors text-sm shadow-inner font-medium"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-espresso-charcoal/70 flex items-center gap-1.5">
                      <Mail className="w-4 h-4 text-gold" /> Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-5 py-3 rounded-full border border-gold/45 bg-espresso-white text-espresso-charcoal placeholder:text-espresso-charcoal/50 focus:outline-none focus:border-gold transition-colors text-sm shadow-inner font-medium"
                    />
                  </div>
                </div>

                {/* Details Row 2 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-espresso-charcoal/70 flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-gold" /> Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="10-digit number"
                      min={10}
                      maxLength={10}
                      pattern="\d{10}"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-5 py-3 rounded-full border border-gold/45 bg-espresso-white text-espresso-charcoal placeholder:text-espresso-charcoal/50 focus:outline-none focus:border-gold transition-colors text-sm shadow-inner font-medium"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-espresso-charcoal/70 flex items-center gap-1.5">
                      Number of Persons
                    </label>
                    <input
                      type="number"
                      name="person"
                      placeholder="Guests count"
                      min={1}
                      required
                      value={formData.person}
                      onChange={handleChange}
                      className="w-full px-5 py-3 rounded-full border border-gold/45 bg-espresso-white text-espresso-charcoal placeholder:text-espresso-charcoal/50 focus:outline-none focus:border-gold transition-colors text-sm shadow-inner font-medium"
                    />
                  </div>
                </div>

                {/* Date and Time Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-espresso-charcoal/70 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-gold" /> Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-5 py-3 rounded-full border border-gold/45 bg-espresso-white text-espresso-charcoal placeholder:text-espresso-charcoal/50 focus:outline-none focus:border-gold transition-colors text-sm shadow-inner font-medium"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-espresso-charcoal/70 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-gold" /> Arrival Time
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        name="time"
                        placeholder="Time (e.g. 7:30)"
                        required
                        value={formData.time}
                        onChange={handleChange}
                        className="flex-grow px-5 py-3 rounded-full border border-gold/45 bg-espresso-white text-espresso-charcoal placeholder:text-espresso-charcoal/50 focus:outline-none focus:border-gold transition-colors text-sm shadow-inner font-medium"
                      />
                      <select
                        name="amPm"
                        value={formData.amPm}
                        onChange={handleChange}
                        className="px-4 py-3 rounded-full border border-gold/45 bg-espresso-white text-espresso-charcoal focus:outline-none focus:border-gold text-sm shrink-0 shadow-inner font-medium"
                      >
                        <option value="AM">AM</option>
                        <option value="PM">PM</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Celebration */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-espresso-charcoal/70 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-gold" /> Celebration / Event Notes
                  </label>
                  <textarea
                    name="celebration"
                    rows={2}
                    placeholder="Event info (Birthday Party, Private Event, Customized Cake requirement, etc.)"
                    value={formData.celebration}
                    onChange={handleChange}
                    className="w-full px-5 py-3 rounded-2xl border border-gold/45 bg-espresso-white text-espresso-charcoal placeholder:text-espresso-charcoal/50 focus:outline-none focus:border-gold transition-colors text-sm shadow-inner font-medium"
                  />
                </div>

                {/* Interactive Dynamic Order Builder */}
                <div className="border-t border-gold/10 pt-8 mt-4">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-playfair text-xl font-bold text-espresso-charcoal tracking-wide">
                      Select Menu Items
                    </h3>
                    <button
                      type="button"
                      onClick={addRow}
                      className="px-4 py-2 bg-gold/10 text-gold border border-gold/30 rounded-full hover:bg-gold hover:text-white transition-all duration-300 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                    >
                      <Plus className="w-4 h-4" /> Add Item
                    </button>
                  </div>

                  <div className="flex flex-col gap-4">
                    {orderRows.map((row) => (
                      <div
                        key={row.rowId}
                        className="grid grid-cols-12 gap-3 items-center bg-espresso-cream/30 border border-gold/10 p-4 rounded-2xl"
                      >
                        {/* Menu Item Dropdown */}
                        <div className="col-span-12 sm:col-span-6 flex flex-col gap-1">
                          <label className="text-[10px] uppercase tracking-wider text-espresso-charcoal/50 font-bold">
                            Select Dish
                          </label>
                          <select
                            value={row.itemName}
                            onChange={(e) => handleItemChange(row.rowId, e.target.value)}
                            required
                            className="w-full px-4 py-2.5 rounded-full border border-gold/45 bg-espresso-white text-espresso-charcoal text-sm focus:outline-none focus:border-gold transition-colors shadow-inner font-medium"
                          >
                            <option value="">-Please Select-</option>
                            {allMenuItems.map((item) => (
                              <option key={item.name} value={item.name} className="text-espresso-charcoal bg-espresso-white">
                                {item.name} ({item.price} RS)
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Quantity Dropdown */}
                        <div className="col-span-5 sm:col-span-3 flex flex-col gap-1">
                          <label className="text-[10px] uppercase tracking-wider text-espresso-charcoal/50 font-bold">
                            Quantity
                          </label>
                          <select
                            value={row.quantity}
                            onChange={(e) => handleQuantityChange(row.rowId, parseInt(e.target.value))}
                            className="w-full px-4 py-2.5 rounded-full border border-gold/45 bg-espresso-white text-espresso-charcoal text-sm focus:outline-none focus:border-gold transition-colors shadow-inner font-medium"
                          >
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                              <option key={num} value={num} className="text-espresso-charcoal bg-espresso-white">
                                {num}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Amount */}
                        <div className="col-span-5 sm:col-span-2 flex flex-col justify-center gap-1 text-center sm:text-left">
                          <span className="text-[10px] uppercase tracking-wider text-espresso-charcoal/50 font-bold">
                            Amount
                          </span>
                          <span className="font-mono text-gold font-bold text-sm h-10 flex items-center justify-center sm:justify-start">
                            {getRowAmount(row)} RS
                          </span>
                        </div>

                        {/* Remove Action */}
                        <div className="col-span-2 sm:col-span-1 flex justify-end">
                          <button
                            type="button"
                            onClick={() => removeRow(row.rowId)}
                            className="p-2.5 rounded-full hover:bg-red-500/10 text-foreground/45 hover:text-red-500 transition-colors border border-transparent hover:border-red-500/20"
                            aria-label="Remove item row"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Submission & Grand Total */}
                <div className="border-t border-gold/10 pt-8 mt-6 flex flex-col sm:flex-row justify-between items-center gap-6">
                  <div className="flex flex-col gap-1 text-center sm:text-left">
                    <span className="text-xs uppercase tracking-widest text-espresso-charcoal/60 font-bold">
                      Grand Total Amount
                    </span>
                    <span className="font-mono text-3xl font-extrabold text-gold text-gold-gradient shadow-sm">
                      {getGrandTotal()} RS
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 bg-gold text-white font-bold rounded-full hover:bg-transparent hover:text-gold border border-gold transition-all duration-300 uppercase text-xs tracking-widest shadow-md shadow-gold/15"
                  >
                    Submit Reservation
                  </button>
                </div>
              </form>

              {/* Warning/Notes */}
              <div className="mt-12 pt-8 border-t border-gold/5 text-center flex flex-col gap-1.5 text-xs text-espresso-charcoal/50 italic leading-relaxed">
                <p>*Please call us after placing your order - <a href="tel:+918209008626" className="text-gold hover:underline font-bold">+91-8209008626 (HungerLand Cafe)</a>*</p>
                <p>*For celebrations or any other special events, please call us 30 minutes before you reach.*</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
