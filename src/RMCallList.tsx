import React, { useState, useEffect } from 'react';
import clients from './clients.json';

interface Client {
  id: number;
  name: string;
  lastContact: string;
  potentialValue: number;
  engagementScore: number;
  potentialGrowth: number;
  recommendedProducts: string[];
  conversationStarters: string[];
}

const RMCallList: React.FC = () => {
  const [sortedClients, setSortedClients] = useState<Client[]>([]);

  useEffect(() => {
    const filtered = clients.filter(client => client.potentialValue > 100000);

    const sorted = [...filtered].sort((a, b) => {
      // Prioritize by potential growth (descending)
      if (a.potentialGrowth !== b.potentialGrowth) {
        return b.potentialGrowth - a.potentialGrowth;
      }
      // Then by engagement score (descending)
      if (a.engagementScore !== b.engagementScore) {
        return b.engagementScore - a.engagementScore;
      }
      // Finally, by last contact date (ascending)
      return new Date(a.lastContact).getTime() - new Date(b.lastContact).getTime();
    });
    setSortedClients(sorted);
  }, []);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>RM Co-pilot (Next Best Conversation)</h1>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {sortedClients.map(client => (
          <li key={client.id} style={{
            padding: '15px',
            borderBottom: '1px solid #ccc',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px'
          }}>
            <div>
              <h3 style={{ margin: 0, color: '#007bff' }}>{client.name}</h3>
              <p style={{ margin: '5px 0 0', color: '#666' }}>Last Contact: {client.lastContact}</p>
              <p style={{ margin: '5px 0 0', fontWeight: 'bold' }}>Potential Value: ${client.potentialValue.toLocaleString()}</p>
              <p style={{ margin: '5px 0 0', color: client.engagementScore > 90 ? 'green' : (client.engagementScore > 70 ? 'orange' : 'red') }}>
                Engagement Score: {client.engagementScore}
              </p>
              <p style={{ margin: '5px 0 0', fontWeight: 'bold' }}>Potential Growth: {client.potentialGrowth * 100}%</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <h4 style={{ margin: '0 0 5px', color: '#333' }}>Recommended Products</h4>
              <ul style={{ margin: 0, padding: 0, listStyleType: 'none' }}>
                {client.recommendedProducts.map(product => (
                  <li key={product} style={{ color: '#555' }}>{product}</li>
                ))}
              </ul>
            </div>
            <div style={{ gridColumn: '1 / -1', marginTop: '10px' }}>
              <h4 style={{ margin: '0 0 5px', color: '#333' }}>Next Best Conversation</h4>
              <ul style={{ margin: 0, padding: '0 0 0 20px', listStyleType: 'disc' }}>
                {client.conversationStarters.map(starter => (
                  <li key={starter} style={{ color: '#555', marginBottom: '5px' }}>{starter}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RMCallList;
