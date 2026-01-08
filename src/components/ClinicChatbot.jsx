import React from 'react';
import ChatBot from 'react-chatbotify';

const ClinicChatbot = () => {
  const flow = {
    start: {
      message:
        'Hello! I am the clinic assistant chatbot. I will think about your questions and try to match them to clinic information. You can type freely or use the quick buttons below.',
      options: [
        'Hi / Hello / Hey',
        'Who are you?',
        'Which languages do you support?',
        'Where is the clinic located?',
        'What are your working hours?',
        'Who is the doctor?',
        'What services do you provide?',
        'Do you offer online consultation?',
        'How can I book an appointment?',
        'What are the consultation fees?',
        'I have a medical problem / pain / symptoms',
        'Emergency / serious condition',
        'User writes in Urdu / Roman Urdu / Other language',
        'Thank you / Thanks'
      ],
      path: params => {
        const raw = params.userInput || '';
        const text = raw.toLowerCase().trim();

        if (text.includes('hi') || text.includes('hello') || text.includes('hey')) {
          return 'q1';
        }
        if (text.includes('who are you')) {
          return 'q2';
        }
        if (text.includes('language')) {
          return 'q3';
        }
        if (text.includes('where') && text.includes('clinic')) {
          return 'q4';
        }
        if (text.includes('time') || text.includes('hour') || text.includes('open')) {
          return 'q5';
        }
        if (text.includes('doctor') || text.includes('physician')) {
          return 'q6';
        }
        if (text.includes('service') || text.includes('treat') || text.includes('provide')) {
          return 'q7';
        }
        if (text.includes('online') || text.includes('video') || text.includes('call')) {
          return 'q8';
        }
        if (text.includes('appointment') || text.includes('book') || text.includes('visit')) {
          return 'q9';
        }
        if (text.includes('fee') || text.includes('charge') || text.includes('price')) {
          return 'q11';
        }
        if (text.includes('pain') || text.includes('problem') || text.includes('symptom')) {
          return 'q12';
        }
        if (text.includes('emergency') || text.includes('serious')) {
          return 'q13';
        }
        if (text.includes('urdu')) {
          return 'q14';
        }
        if (text.includes('thank')) {
          return 'q15';
        }

        switch (raw) {
          case 'Hi / Hello / Hey':
            return 'q1';
          case 'Who are you?':
            return 'q2';
          case 'Which languages do you support?':
            return 'q3';
          case 'Where is the clinic located?':
            return 'q4';
          case 'What are your working hours?':
            return 'q5';
          case 'Who is the doctor?':
            return 'q6';
          case 'What services do you provide?':
            return 'q7';
          case 'Do you offer online consultation?':
            return 'q8';
          case 'How can I book an appointment?':
            return 'q9';
          case 'What are the consultation fees?':
            return 'q11';
          case 'I have a medical problem / pain / symptoms':
            return 'q12';
          case 'Emergency / serious condition':
            return 'q13';
          case 'User writes in Urdu / Roman Urdu / Other language':
            return 'q14';
          case 'Thank you / Thanks':
            return 'q15';
          default:
            return 'fallback';
        }
      }
    },
    q1: {
      message: 'Hello! Welcome to our medical clinic.\nHow can I assist you today?',
      path: 'start'
    },
    q2: {
      message:
        'I’m an automated assistant for this medical clinic.\nI help visitors with clinic information and appointment requests.',
      path: 'start'
    },
    q3: {
      message: 'I can assist you in English only.\nPlease continue in English.',
      path: 'start'
    },
    q4: {
      message: 'The clinic is located in Pakistan.\nFor exact location details, our staff will guide you.',
      path: 'start'
    },
    q5: {
      message: 'Our clinic operates from Monday to Saturday, 10:00 AM to 8:00 PM.\nSunday is closed.',
      path: 'start'
    },
    q6: {
      message:
        'The clinic is managed by a qualified general physician with several years of clinical experience.',
      path: 'start'
    },
    q7: {
      message:
        'We provide:\n• General health consultations\n• Fever, flu, cough, and cold treatment\n• Blood pressure monitoring\n• Diabetes-related checkups\n• Routine medical examinations',
      path: 'start'
    },
    q8: {
      message:
        'Online consultation availability depends on the doctor’s schedule.\nPlease contact the clinic staff for confirmation.',
      path: 'start'
    },
    q9: {
      message:
        'I can help you request an appointment.\nPlease share your name, preferred day, and preferred time.',
      path: 'q10'
    },
    q10: {
      message:
        'Thank you.\nOur clinic team will contact you shortly to confirm your appointment.',
      path: 'start'
    },
    q11: {
      message:
        'Consultation fees may vary depending on the visit.\nPlease contact the clinic directly for exact charges.',
      path: 'start'
    },
    q12: {
      message:
        'I’m not able to provide medical advice or diagnosis.\nPlease consult the doctor or visit the clinic for proper treatment.',
      path: 'start'
    },
    q13: {
      message: 'For medical emergencies, please visit the nearest hospital immediately.',
      path: 'start'
    },
    q14: {
      message: 'Sorry, I can assist you in English only.\nPlease continue in English.',
      path: 'start'
    },
    q15: {
      message:
        'You’re welcome.\nFeel free to reach out if you need any further assistance.',
      path: 'start'
    },
    fallback: {
      message:
        'I am thinking about your question but could not fully understand it.\nPlease rephrase it simply or choose one of the quick questions below.',
      path: 'start'
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 max-w-xs">
      <ChatBot
        flow={flow}
        options={{
          theme: {
            embedded: true
          },
          botMessage: {
            simStream: true,
            streamSpeed: 25
          },
          chatWindow: {
            showHeader: true,
            title: 'Clinic Assistant'
          }
        }}
      />
    </div>
  );
};

export default ClinicChatbot;

