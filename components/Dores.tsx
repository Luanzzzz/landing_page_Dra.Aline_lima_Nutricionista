import React from 'react';
import { PAIN_CARDS } from '../constants';

const Dores: React.FC = () => {
    return (
        <section id="dores" className="py-24 bg-lightGray/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <p className="font-sans text-xs font-semibold uppercase tracking-widest text-purple mb-3">
                        Você se identifica?
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-tight mb-5">
                        Seu corpo está tentando te dizer algo
                    </h2>
                    <p className="font-sans text-muted text-lg leading-relaxed">
                        Estes sinais não são "normais" e não precisam ser tolerados.
                        Existe uma raiz em comum — e um caminho para resolvê-la.
                    </p>
                </div>

                {/* Pain Cards Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {PAIN_CARDS.map((card, index) => (
                        <div
                            key={index}
                            className="group relative bg-white rounded-3xl p-7 border border-lightGray hover:border-purple hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
                        >
                            {/* Icon */}
                            <div className="w-14 h-14 rounded-2xl bg-cream flex items-center justify-center mb-5 group-hover:bg-navy transition-colors duration-300">
                                <card.icon
                                    size={26}
                                    className="text-navy group-hover:text-white transition-colors duration-300"
                                />
                            </div>

                            {/* Title */}
                            <h3 className="font-display text-xl font-bold text-navy mb-3 leading-tight">
                                {card.title}
                            </h3>

                            {/* Description */}
                            <p className="font-sans text-sm text-muted leading-relaxed flex-grow mb-5">
                                {card.description}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {card.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="inline-block px-3 py-1 bg-cream text-purple font-sans text-xs font-medium rounded-full border border-purple/20"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Bottom accent line on hover */}
                            <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-purple scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
                        </div>
                    ))}
                </div>

                {/* Connecting statement */}
                <div className="mt-16 text-center">
                    <div className="inline-flex items-center gap-4 bg-white rounded-2xl px-8 py-5 border border-lightGray shadow-sm">
                        <div className="w-2 h-10 bg-gold rounded-full flex-shrink-0" />
                        <p className="font-sans text-base text-navy leading-relaxed text-left max-w-xl">
                            <strong className="font-semibold text-navy">Todos esses quadros têm uma raiz em comum:</strong>{' '}
                            desequilíbrio intestinal. É por isso que meu método sempre começa pelo intestino — e os resultados aparecem em cascata.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Dores;
