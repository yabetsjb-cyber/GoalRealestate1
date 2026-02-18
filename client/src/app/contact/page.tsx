'use client';

import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';

import api from '@/lib/api';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        subject: '',
        message: '',
    });
    const [status, setStatus] = useState('');

    const { firstName, lastName, phone, email, subject, message } = formData;

    const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('Sending...');

        try {
            const response = await api.post('/listings/contact/', {
                name: `${firstName} ${lastName}`.trim(),
                phone,
                email,
                subject,
                message,
                listing: 'General Inquiry',
                listing_id: 0
            });
            setStatus('Thank you! Your message has been sent successfully.');
            setFormData({ firstName: '', lastName: '', phone: '', email: '', subject: '', message: '' });
        } catch (err: any) {
            console.error('Contact form error:', err);
            const errorMessage = err?.response?.data?.error || 'Failed to send message. Please try again.';
            setStatus(`Error: ${errorMessage}`);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Contact Us</h1>
                    <p className="mt-4 text-xl text-gray-500">We're here to help you find your perfect property.
                        <br />
                        Goal Marketing & Property Management

                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                        <h2 className="text-2xl font-bold text-gray-900 mb-8">Get in Touch</h2>
                        <div className="space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                                    <FaPhone size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">Phone</h3>
                                    <p className="text-gray-600">
                                        +251 913597856 <br />
                                        +251 942516140<br />
                                        +251 963156112

                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="bg-green-100 p-3 rounded-full text-green-600">
                                    <FaWhatsapp size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">WhatsApp</h3>
                                    <p className="text-gray-600">+251 942516140</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="bg-purple-100 p-3 rounded-full text-purple-600">
                                    <FaEnvelope size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">Email</h3>
                                    <p className="text-gray-600">goalrealestatemarketingtrading@gmail.com</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="bg-red-100 p-3 rounded-full text-red-600">
                                    <FaMapMarkerAlt size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">Office</h3>
                                    <p className="text-gray-600">22 Golagol Tower, Addis Ababa, Ethiopia</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                        <form onSubmit={onSubmit} autoComplete="off">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label className="block text-gray-700 text-sm font-bold mb-2">First Name</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={firstName}
                                        onChange={onChange}
                                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-black font-medium"
                                        placeholder="First Name"
                                        autoComplete="off"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Last Name</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={lastName}
                                        onChange={onChange}
                                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-black font-medium"
                                        placeholder="Last Name"
                                        autoComplete="off"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="mb-6">
                                <label className="block text-gray-700 text-sm font-bold mb-2">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={phone}
                                    onChange={onChange}
                                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-black font-medium"
                                    placeholder="+251 9..."
                                    autoComplete="off"
                                />
                            </div>
                            <div className="mb-6">
                                <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={email}
                                    onChange={onChange}
                                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-black font-medium"
                                    placeholder="Your Email Address"
                                    autoComplete="off"
                                    required
                                />
                            </div>
                            <div className="mb-6">
                                <label className="block text-gray-700 text-sm font-bold mb-2">Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={subject}
                                    onChange={onChange}
                                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-black font-medium"
                                    placeholder="How can we help?"
                                    autoComplete="off"
                                    required
                                />
                            </div>
                            <div className="mb-6">
                                <label className="block text-gray-700 text-sm font-bold mb-2">Message</label>
                                <textarea
                                    name="message"
                                    value={message}
                                    onChange={onChange}
                                    rows={5}
                                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-black font-medium"
                                    placeholder="Your message here..."
                                    autoComplete="off"
                                    required
                                ></textarea>
                            </div>
                            {status && <p className="mb-4 text-green-600 font-bold">{status}</p>}
                            <button
                                type="submit"
                                className="w-full bg-gray-900 text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition duration-300"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
