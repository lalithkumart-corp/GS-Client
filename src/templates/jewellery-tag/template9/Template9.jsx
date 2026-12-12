import './Template9.scss';

const Template9 = ({ size, itemName, productId }) => (
    <div className="jewellery-tag-template-9-label">
        <div className="label-content-section">
            <div className="tag-body">
                <div className="tag-half">
                    <div className="tag-row tag-row-title">SIZE</div>
                    <div className="tag-row tag-row-value">{size || ''}</div>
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

export default Template9;