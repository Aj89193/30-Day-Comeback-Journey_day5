#brute method
#time - O(n**2)
#space -O(1)

def max_profit_brute(stocks):
    n=len(stocks)
    profit=0
    for i in range(n):
        for j in range(i+1,n):
            price=stocks[j]-stocks[i]
            profit=max(price,profit)
    return profit

# Optimized way



def max_profit_optm(stocks):
    if len(stocks)==0:
       return 0
    min_price=float('inf')
    max_profit=0
   
    for stock in stocks:
       min_price=min(stock,min_price)
       profit=stock-min_price
       max_profit=max(profit,max_profit)
    return max_profit





print(max_profit_brute([7,1,5,3,6,4]))  # 5
print(max_profit_brute([7,6,4,3,1]))    # 0
print(max_profit_optm([1,2]))          # 1
