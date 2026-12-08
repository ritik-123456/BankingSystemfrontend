import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { useDashboardData } from '../hooks/useDashboardData';
import { gsap } from '../utils/gsapConfig';
import { StatsBanner } from '../components/dashboard/StatsBanner';
import { CardsSection } from '../components/dashboard/CardsSection';
import { QuickActions } from '../components/dashboard/QuickActions';
import { AuditLedgerFeed } from '../components/dashboard/AuditLedgerFeed';
import { TransferModal } from '../components/dashboard/modals/TransferModal';
import { FaucetModal } from '../components/dashboard/modals/FaucetModal';
import { IssueCardModal } from '../components/dashboard/modals/IssueCardModal';

export function DashboardPage() {
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const { accounts, transactions, loadingData, totalBalance, refreshDashboardData } = useDashboardData({
    isAuthenticated,
    showToast,
  });

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'cards' | 'ledger'
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showFaucetModal, setShowFaucetModal] = useState(false);
  const [showIssueCardModal, setShowIssueCardModal] = useState(false);
  const dashRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.stat-card', {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, dashRef);
    return () => ctx.revert();
  }, []);

  const handleCopyAccount = (text, label) => {
    navigator.clipboard.writeText(text);
    showToast(`Copied ${label} ID to clipboard!`, 'info');
  };

  const handleOpenTransfer = () => {
    if (accounts.length === 0) {
      showToast('Please create a bank account first.', 'error');
      return;
    }
    setShowTransferModal(true);
  };

  const handleOpenFaucet = () => {
    if (accounts.length === 0) {
      showToast('Please create a bank account first.', 'error');
      return;
    }
    setShowFaucetModal(true);
  };

  return (
    <main ref={dashRef} className="dashboard-shell">
      <div className="container">
        <div className="dashboard-topbar">
          <div>
            <h1 className="dashboard-heading">Welcome, {user?.name}</h1>
            <p className="dashboard-subtext">Manage your virtual banking cards, execute transfers, and audit live ledger entries.</p>
          </div>

          <div className="dashboard-tabs" role="tablist">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'cards', label: 'Cards & Vaults' },
              { id: 'ledger', label: 'Audit Ledger' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`dashboard-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="dashboard-grid">
          <StatsBanner
            totalBalance={totalBalance}
            accountsCount={accounts.length}
            loadingData={loadingData}
            onRefresh={refreshDashboardData}
          />

          {activeTab === 'overview' && (
            <>
              <section style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <CardsSection
                  accounts={accounts}
                  onIssueCard={() => setShowIssueCardModal(true)}
                  onCopyAccount={handleCopyAccount}
                />
                <QuickActions onOpenTransfer={handleOpenTransfer} onOpenFaucet={handleOpenFaucet} />
              </section>

              <section>
                <AuditLedgerFeed transactions={transactions} accounts={accounts} />
              </section>
            </>
          )}

          {activeTab === 'cards' && (
            <section className="full-width" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <CardsSection
                accounts={accounts}
                onIssueCard={() => setShowIssueCardModal(true)}
                onCopyAccount={handleCopyAccount}
              />
              <QuickActions onOpenTransfer={handleOpenTransfer} onOpenFaucet={handleOpenFaucet} />
            </section>
          )}

          {activeTab === 'ledger' && (
            <section className="full-width">
              <AuditLedgerFeed transactions={transactions} accounts={accounts} />
            </section>
          )}
        </div>
      </div>

      <TransferModal
        isOpen={showTransferModal}
        onClose={() => setShowTransferModal(false)}
        accounts={accounts}
        onSuccess={refreshDashboardData}
        showToast={showToast}
      />

      <FaucetModal
        isOpen={showFaucetModal}
        onClose={() => setShowFaucetModal(false)}
        accounts={accounts}
        onSuccess={refreshDashboardData}
        showToast={showToast}
      />

      <IssueCardModal
        isOpen={showIssueCardModal}
        onClose={() => setShowIssueCardModal(false)}
        onSuccess={refreshDashboardData}
        showToast={showToast}
      />
    </main>
  );
}
