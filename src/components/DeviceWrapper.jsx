import './DeviceWrapper.css';

/**
 * Responsive phone device wrapper for desktop preview; renders edge-to-edge on mobile.
 */
export function DeviceWrapper({ children }) {
  return (
    <div className="device-viewport">
      <div className="device-chassis">
        <span aria-hidden="true" className="device-chassis__btn device-chassis__btn--mute" />
        <span aria-hidden="true" className="device-chassis__btn device-chassis__btn--vol-up" />
        <span aria-hidden="true" className="device-chassis__btn device-chassis__btn--vol-down" />
        <span aria-hidden="true" className="device-chassis__btn device-chassis__btn--power" />
        <div className="device-screen">
          <div aria-hidden="true" className="device-island" />
          {children}
          <div aria-hidden="true" className="device-home-indicator" />
        </div>
      </div>
    </div>
  );
}
