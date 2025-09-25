
import React, { useState, useEffect } from 'react';
import { CONTACT_INFO } from '../constants';
import { 
    servicesList,
    PhoneIcon,
    WebsiteIcon,
    EmailIcon,
    AddressIcon,
    UploadIcon
} from './data'; // Import all data and icons from the new central file


const initialFormData = {
    name: '',
    phone: '',
    email: '',
    service: '',
    description: '',
    urgency: 'normal',
    address: '',
    file: null as File | null,
    contactMethod: 'phone',
    captcha: '',
};

const Contact: React.FC = () => {
    const [formData, setFormData] = useState(initialFormData);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [captcha, setCaptcha] = useState({ num1: 0, num2: 0 });

    const generateCaptcha = () => {
        setCaptcha({
            num1: Math.floor(Math.random() * 10) + 1,
            num2: Math.floor(Math.random() * 10) + 1,
        });
    };

    useEffect(() => {
        generateCaptcha();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData({ ...formData, file: e.target.files[0] });
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        if (parseInt(formData.captcha, 10) !== captcha.num1 + captcha.num2) {
            alert('کد امنیتی وارد شده صحیح نیست. لطفاً دوباره تلاش کنید.');
            generateCaptcha();
            setFormData({ ...formData, captcha: '' });
            return;
        }

        console.log("Form submitted:", {
            ...formData,
            file: formData.file?.name // For logging purposes
        });

        setIsSubmitted(true);
        setFormData(initialFormData);
        generateCaptcha();
        
        setTimeout(() => setIsSubmitted(false), 6000);
    };

    return (
        <section id="contact" className="py-20 bg-slate-800">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-white">تماس با ما و ثبت سفارش آنلاین</h2>
                    <p className="text-gray-400 mt-4">برای دریافت مشاوره یا ثبت سفارش، فرم زیر را تکمیل کنید.</p>
                </div>
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* ORDER FORM */}
                    <div className="lg:w-2/3">
                         {isSubmitted ? (
                            <div className="bg-green-500/20 text-green-300 p-6 rounded-lg text-center h-full flex flex-col justify-center">
                                <h3 className="text-2xl font-bold mb-4">سفارش شما با موفقیت ثبت شد!</h3>
                                <p>کارشناسان ما به زودی از طریق روش ارتباطی انتخابی شما، با شما تماس خواهند گرفت.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">نام و نام خانوادگی <span className="text-red-500">*</span></label>
                                        <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="w-full bg-slate-700 border-slate-600 rounded-md py-2 px-4 text-white focus:ring-cyan-500 focus:border-cyan-500 transition"/>
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">شماره تماس <span className="text-red-500">*</span></label>
                                        <input type="tel" name="phone" id="phone" required value={formData.phone} onChange={handleChange} className="w-full bg-slate-700 border-slate-600 rounded-md py-2 px-4 text-white focus:ring-cyan-500 focus:border-cyan-500 transition"/>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">ایمیل (اختیاری)</label>
                                    <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className="w-full bg-slate-700 border-slate-600 rounded-md py-2 px-4 text-white focus:ring-cyan-500 focus:border-cyan-500 transition"/>
                                </div>
                                
                                <div>
                                    <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">نوع خدمت مورد نیاز <span className="text-red-500">*</span></label>
                                    <select name="service" id="service" required value={formData.service} onChange={handleChange} className="w-full bg-slate-700 border-slate-600 rounded-md py-2 px-4 text-white focus:ring-cyan-500 focus:border-cyan-500 transition">
                                        <option value="">انتخاب کنید...</option>
                                        {servicesList.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                                        <option value="other">سایر خدمات</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">توضیحات کامل درباره نیاز یا سفارش</label>
                                    <textarea name="description" id="description" rows={4} value={formData.description} onChange={handleChange} className="w-full bg-slate-700 border-slate-600 rounded-md py-2 px-4 text-white focus:ring-cyan-500 focus:border-cyan-500 transition"></textarea>
                                </div>

                                <div>
                                    <label htmlFor="address" className="block text-sm font-medium text-gray-300 mb-2">آدرس دقیق (برای خدمات حضوری یا ارسال)</label>
                                    <input type="text" name="address" id="address" value={formData.address} onChange={handleChange} className="w-full bg-slate-700 border-slate-600 rounded-md py-2 px-4 text-white focus:ring-cyan-500 focus:border-cyan-500 transition"/>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">زمان مورد نظر</label>
                                        <div className="flex gap-x-6 bg-slate-700 border-slate-600 rounded-md p-2">
                                            <label className="flex items-center gap-2 text-white cursor-pointer">
                                                <input type="radio" name="urgency" value="normal" checked={formData.urgency === 'normal'} onChange={handleChange} className="form-radio bg-slate-900 text-cyan-500 focus:ring-cyan-500"/>
                                                عادی
                                            </label>
                                            <label className="flex items-center gap-2 text-white cursor-pointer">
                                                <input type="radio" name="urgency" value="urgent" checked={formData.urgency === 'urgent'} onChange={handleChange} className="form-radio bg-slate-900 text-cyan-500 focus:ring-cyan-500"/>
                                                فوری
                                            </label>
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="contactMethod" className="block text-sm font-medium text-gray-300 mb-2">روش تماس ترجیحی</label>
                                        <select name="contactMethod" id="contactMethod" value={formData.contactMethod} onChange={handleChange} className="w-full bg-slate-700 border-slate-600 rounded-md py-2.5 px-4 text-white focus:ring-cyan-500 focus:border-cyan-500 transition">
                                            <option value="phone">تلفن</option>
                                            <option value="sms">پیامک</option>
                                            <option value="whatsapp">واتساپ</option>
                                            <option value="telegram">تلگرام</option>
                                        </select>
                                    </div>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">بارگذاری فایل (اختیاری)</label>
                                    <label htmlFor="file" className="w-full bg-slate-700 border-slate-600 rounded-md py-2 px-4 text-gray-400 focus:ring-cyan-500 focus:border-cyan-500 transition flex items-center justify-center gap-2 cursor-pointer hover:bg-slate-600">
                                        <UploadIcon className="w-5 h-5" />
                                        <span>{formData.file ? formData.file.name : "یک فایل را انتخاب کنید..."}</span>
                                    </label>
                                    <input type="file" name="file" id="file" onChange={handleFileChange} className="hidden"/>
                                </div>

                                <div className="bg-slate-700/50 p-3 rounded-lg flex flex-col md:flex-row items-center justify-between gap-4">
                                    <label htmlFor="captcha" className="block text-sm font-medium text-gray-300">
                                        کد امنیتی: حاصل {captcha.num1} + {captcha.num2} چند می‌شود؟ <span className="text-red-500">*</span>
                                    </label>
                                    <input type="number" name="captcha" id="captcha" required value={formData.captcha} onChange={handleChange} className="w-full md:w-32 bg-slate-900 border-slate-600 rounded-md py-2 px-4 text-white focus:ring-cyan-500 focus:border-cyan-500 transition text-center"/>
                                </div>

                                <button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105">ارسال سفارش</button>
                            </form>
                        )}
                    </div>
                    {/* CONTACT INFO */}
                    <div className="lg:w-1/3">
                        <div className="bg-slate-700/50 p-8 rounded-2xl shadow-2xl shadow-cyan-500/10 border border-slate-700 sticky top-24">
                            <h3 className="text-2xl font-semibold text-white mb-6">اطلاعات تماس</h3>
                            <ul className="space-y-5 text-gray-300">
                                <li className="flex items-start gap-4 p-3 rounded-lg hover:bg-slate-600/50 transition-colors duration-300">
                                    <PhoneIcon className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-semibold text-white">تلفن (سعید بتویی):</span>
                                        <span className="block tracking-wider" dir="ltr">{CONTACT_INFO.phone}</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4 p-3 rounded-lg hover:bg-slate-600/50 transition-colors duration-300">
                                    <WebsiteIcon className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-semibold text-white">وب‌سایت:</span>
                                        <a href={CONTACT_INFO.website} target="_blank" rel="noopener noreferrer" className="block hover:text-cyan-400 transition-colors">{CONTACT_INFO.website}</a>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4 p-3 rounded-lg hover:bg-slate-600/50 transition-colors duration-300">
                                    <EmailIcon className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-semibold text-white">ایمیل:</span>
                                        <span className="block">{CONTACT_INFO.email}</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4 p-3 rounded-lg hover:bg-slate-600/50 transition-colors duration-300">
                                    <AddressIcon className="w-6 h-6 text-cyan-400 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-semibold text-white">آدرس:</span>
                                        <span className="block">{CONTACT_INFO.address}</span>
                                    </div>
                                </li>
                            </ul>
                            <div className="mt-8 rounded-lg overflow-hidden shadow-lg">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52945.72898926956!2d48.34789886301382!3d34.19504501758652!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fee471df42f1d97%3A0x6b24de81de98e3b!2sNahavand%2C%20Hamadan%20Province%2C%20Iran!5e0!3m2!1sen!2s!4v1685000000000!5m2!1sen!2s"
                                    width="100%"
                                    height="200"
                                    style={{ border: 0 }}
                                    allowFullScreen={true}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="موقعیت مکانی آوای نهاوند"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
