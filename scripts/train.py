from __future__ import annotations

import argparse
import os
from typing import List, Optional

import numpy as np
import matplotlib.pyplot as plt

from house_price_gd.model import LinearRegressionGD
from house_price_gd.data import (
    generate_synthetic_housing_data,
    load_csv,
    train_test_split,
    prepare_features,
)
from house_price_gd.metrics import mse, rmse, mae, r2


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Train a simple Linear Regression (Gradient Descent) for house prices",
        formatter_class=argparse.ArgumentDefaultsHelpFormatter,
    )

    data_group = parser.add_mutually_exclusive_group(required=False)
    data_group.add_argument(
        "--data",
        type=str,
        default=None,
        help="Path to CSV file. If omitted, synthetic data will be generated.",
    )
    data_group.add_argument(
        "--synthetic",
        action="store_true",
        help="Use synthetic data instead of loading a CSV.",
    )

    parser.add_argument("--n_samples", type=int, default=500, help="Synthetic samples")
    parser.add_argument("--noise_std", type=float, default=10000.0, help="Synthetic noise std")

    parser.add_argument(
        "--features",
        type=str,
        default=None,
        help="Comma-separated feature column names. Defaults to all except target.",
    )
    parser.add_argument("--target", type=str, default="price", help="Target column name")
    parser.add_argument("--test_size", type=float, default=0.2, help="Test fraction")
    parser.add_argument("--seed", type=int, default=42, help="Random seed")

    parser.add_argument("--learning_rate", type=float, default=0.01, help="Learning rate")
    parser.add_argument("--epochs", type=int, default=500, help="Training epochs")
    parser.add_argument(
        "--batch_size",
        type=int,
        default=0,
        help="Mini-batch size (0 or <=0 means full-batch)",
    )
    parser.add_argument("--no_intercept", action="store_true", help="Do not fit intercept")
    parser.add_argument("--no_standardize", action="store_true", help="Do not standardize features")
    parser.add_argument(
        "--tolerance",
        type=float,
        default=None,
        help="Early stopping if loss improvement < tolerance",
    )
    parser.add_argument(
        "--plot",
        action="store_true",
        help="Save a prediction vs actual scatter plot to the data folder.",
    )

    return parser.parse_args()


def main() -> None:
    args = parse_args()

    rng = np.random.default_rng(args.seed)

    if args.synthetic or not args.data:
        df = generate_synthetic_housing_data(
            n_samples=args.n_samples, noise_std=args.noise_std, random_state=args.seed
        )
    else:
        if not os.path.exists(args.data):
            raise SystemExit(f"CSV file not found: {args.data}")
        df = load_csv(args.data)

    target_col = args.target
    if args.features is None:
        feature_cols = [c for c in df.columns if c != target_col]
    else:
        feature_cols = [c.strip() for c in args.features.split(",") if c.strip()]

    train_df, test_df = train_test_split(
        df, test_size=args.test_size, random_state=args.seed, shuffle=True
    )

    X_train, y_train = prepare_features(train_df, feature_cols, target_col)
    X_test, y_test = prepare_features(test_df, feature_cols, target_col)

    model = LinearRegressionGD(
        learning_rate=args.learning_rate,
        epochs=args.epochs,
        batch_size=None if args.batch_size <= 0 else args.batch_size,
        fit_intercept=not args.no_intercept,
        standardize=not args.no_standardize,
        tolerance=args.tolerance,
        random_state=args.seed,
        verbose=True,
    )

    model.fit(X_train, y_train)

    y_pred_train = model.predict(X_train)
    y_pred_test = model.predict(X_test)

    print("\n=== Train Metrics ===")
    print(f"MSE : {mse(y_train, y_pred_train):.2f}")
    print(f"RMSE: {rmse(y_train, y_pred_train):.2f}")
    print(f"MAE : {mae(y_train, y_pred_train):.2f}")
    print(f"R2  : {r2(y_train, y_pred_train):.4f}")

    print("\n=== Test Metrics ===")
    print(f"MSE : {mse(y_test, y_pred_test):.2f}")
    print(f"RMSE: {rmse(y_test, y_pred_test):.2f}")
    print(f"MAE : {mae(y_test, y_pred_test):.2f}")
    print(f"R2  : {r2(y_test, y_pred_test):.4f}")

    if args.plot:
        os.makedirs("data", exist_ok=True)
        fig, ax = plt.subplots(figsize=(6, 6))
        ax.scatter(y_test, y_pred_test, alpha=0.6, edgecolor="k")
        min_v = float(min(y_test.min(), y_pred_test.min()))
        max_v = float(max(y_test.max(), y_pred_test.max()))
        ax.plot([min_v, max_v], [min_v, max_v], "r--", label="Ideal")
        ax.set_xlabel("Actual Price")
        ax.set_ylabel("Predicted Price")
        ax.set_title("Predicted vs Actual (Test)")
        ax.legend()
        out_path = os.path.join("data", "pred_vs_actual.png")
        fig.tight_layout()
        fig.savefig(out_path, dpi=150)
        print(f"Saved plot to {out_path}")


if __name__ == "__main__":
    main()
