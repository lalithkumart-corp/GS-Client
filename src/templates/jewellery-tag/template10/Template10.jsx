import './Template10.scss';

const Template10 = ({ itemName, productId }) => (
    <div className="jewellery-tag-template-10-label">
        <div className="label-content-section">
            <div className="tag-body">
                <div className="tag-half">
                    <div className="tag-row tag-row-title">{itemName || ''}</div>
                    <div className="tag-row tag-row-value">{productId || ''}</div>
                </div>
                <div className="tag-half">
                    <div className="tag-row tag-row-title">{itemName || ''}</div>
                    <div className="tag-row tag-row-value">{productId || ''}</div>
                </div>
            </div>
            <div className="tag-stem" aria-hidden="true" />
        </div>
    </div>
);

export default Template10;